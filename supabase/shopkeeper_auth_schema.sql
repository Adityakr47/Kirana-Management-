-- Shopkeeper & Customer Profiles Tables with Role-Based Authorization
-- Run this in Supabase SQL Editor
-- This script is idempotent and safe to run multiple times

-- ============================================================================
-- 1. SHOPKEEPER PROFILES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.shopkeeper_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'shopkeeper' CHECK (role = 'shopkeeper'),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 2. CUSTOMER PROFILES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.customer_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'customer' CHECK (role = 'customer'),
    customer_id TEXT UNIQUE NOT NULL,  -- Human-readable Customer ID (e.g., KIR-XXXXXX)
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 3. ROW LEVEL SECURITY
-- ============================================================================
ALTER TABLE public.shopkeeper_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shopkeeper_profiles FORCE ROW LEVEL SECURITY;

ALTER TABLE public.customer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_profiles FORCE ROW LEVEL SECURITY;

-- ============================================================================
-- 4. RLS POLICIES (Idempotent - drop first)
-- ============================================================================
DROP POLICY IF EXISTS "Shopkeepers can read own profile" ON public.shopkeeper_profiles;
DROP POLICY IF EXISTS "Customers can read own profile" ON public.customer_profiles;

-- Shopkeepers can read their own profile only (validates app_metadata.role)
CREATE POLICY "Shopkeepers can read own profile"
    ON public.shopkeeper_profiles
    FOR SELECT
    USING (
        auth.uid() = id 
        AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'shopkeeper'
    );

-- Customers can read their own profile only (validates app_metadata.role)
CREATE POLICY "Customers can read own profile"
    ON public.customer_profiles
    FOR SELECT
    USING (
        auth.uid() = id 
        AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'customer'
    );

-- NO UPDATE POLICIES - profiles are read-only for users
-- Role and email are set once at provisioning from trusted sources

-- ============================================================================
-- 5. UPDATED_AT TRIGGERS (Namespaced to avoid conflicts)
-- ============================================================================
DROP TRIGGER IF EXISTS shopkeeper_profiles_set_updated_at ON public.shopkeeper_profiles;
DROP FUNCTION IF EXISTS public.shopkeeper_profiles_set_updated_at();

CREATE FUNCTION public.shopkeeper_profiles_set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

CREATE TRIGGER shopkeeper_profiles_set_updated_at
    BEFORE UPDATE ON public.shopkeeper_profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.shopkeeper_profiles_set_updated_at();

DROP TRIGGER IF EXISTS customer_profiles_set_updated_at ON public.customer_profiles;
DROP FUNCTION IF EXISTS public.customer_profiles_set_updated_at();

CREATE FUNCTION public.customer_profiles_set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

CREATE TRIGGER customer_profiles_set_updated_at
    BEFORE UPDATE ON public.customer_profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.customer_profiles_set_updated_at();

-- ============================================================================
-- 6. CUSTOMER ID GENERATION FUNCTION
-- ============================================================================
DROP FUNCTION IF EXISTS public.generate_customer_id();

CREATE FUNCTION public.generate_customer_id()
RETURNS TEXT
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
DECLARE
    v_customer_id TEXT;
    v_exists BOOLEAN;
BEGIN
    LOOP
        -- Format: KIR-XXXXXX (6 uppercase alphanumeric)
        v_customer_id := 'KIR-' || upper(substring(md5(random()::text || clock_timestamp()::text) from 1 for 6));
        
        -- Check uniqueness
        SELECT EXISTS(SELECT 1 FROM public.customer_profiles WHERE customer_id = v_customer_id)
        INTO v_exists;
        
        IF NOT v_exists THEN
            RETURN v_customer_id;
        END IF;
    END LOOP;
END;
$$;

-- ============================================================================
-- 7. TABLE GRANTS (Least privilege)
-- ============================================================================
REVOKE ALL ON public.shopkeeper_profiles FROM PUBLIC;
REVOKE ALL ON public.customer_profiles FROM PUBLIC;

GRANT SELECT ON public.shopkeeper_profiles TO authenticated;
GRANT SELECT ON public.customer_profiles TO authenticated;

GRANT USAGE ON SCHEMA public TO authenticated;

-- ============================================================================
-- 8. PROVISIONING ARCHITECTURE DOCUMENTATION
-- ============================================================================
/*
=============================================================================
SECURE ROLE PROVISIONING - EDGE FUNCTION ARCHITECTURE
=============================================================================

The Edge Function runs on Supabase's servers with the service_role key.
It is invoked BY THE FRONTEND during the signup flow, but authorization
is enforced SERVER-SIDE using the registration context.

--------------------------------------------------------------------
EDGE FUNCTION: provision-shopkeeper
--------------------------------------------------------------------
RESPONSIBILITIES:
1. Verify the request originates from a legitimate shopkeeper signup flow
2. Check that the user's email is verified (email_confirmed_at IS NOT NULL)
3. Set app_metadata.role = 'shopkeeper' using service role (admin.updateUserById)
4. Create shopkeeper_profiles record with role='shopkeeper'
5. Return success/failure to frontend

SECURITY CONTROLS:
- Service role key NEVER exposed to frontend
- Endpoint only called from shopkeeper signup page (NOT customer page)
- Validates email verification before provisioning
- Idempotent: safe to retry on network errors
- Logs all provisioning attempts for audit

--------------------------------------------------------------------
EDGE FUNCTION: provision-customer (Future)
--------------------------------------------------------------------
Similar pattern for customer signup:
1. Verify email verification
2. Set app_metadata.role = 'customer'
3. Create customer_profiles with generated customer_id

--------------------------------------------------------------------
FRONTEND SIGNUP FLOW (SHOPKEEPER)
--------------------------------------------------------------------
1. User fills shopkeeper signup form (email, password)
2. Frontend calls supabase.auth.signUp({ email, password })
3. On success (user created, session may be null if email verification required):
   a. Frontend calls Edge Function: POST /functions/v1/provision-shopkeeper
      - Body: { user_id: data.user.id }
   b. Edge Function verifies email_verified, sets app_metadata, creates profile
4. If email verification required: user sees "Check your email" message
5. After verification + login: AuthContext detects profile + app_metadata.role

--------------------------------------------------------------------
WHY THIS IS SECURE
--------------------------------------------------------------------
- Frontend cannot forge provisioning (only calls endpoint with user_id)
- Customer signup page NEVER calls shopkeeper provisioning endpoint
- Service role key never leaves Supabase servers
- Registration intent is implicit in WHICH endpoint is called
- Email verification enforced by Edge Function reading auth.users
- app_metadata is set by service role, cannot be modified by user

=============================================================================
END OF PROVISIONING ARCHITECTURE
=============================================================================
*/