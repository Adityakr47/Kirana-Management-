-- Kirana Management System - Database Migration
-- Version: 1.0
-- Description: Creates shopkeeper_profiles and customer_profiles tables with RLS policies,
--              and a trigger on auth.users for automatic profile creation.

-- ============================================================================
-- TABLE: shopkeeper_profiles
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.shopkeeper_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    phone TEXT,
    shop_name TEXT,
    role TEXT NOT NULL DEFAULT 'shopkeeper' CHECK (role = 'shopkeeper'),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- TABLE: customer_profiles
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.customer_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    phone TEXT,
    role TEXT NOT NULL DEFAULT 'customer' CHECK (role = 'customer'),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- ENABLE ROW LEVEL SECURITY
-- ============================================================================
ALTER TABLE public.shopkeeper_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_profiles ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- SHOPKEEPER PROFILES - RLS POLICIES
-- ============================================================================

-- Shopkeepers can SELECT only their own profile
CREATE POLICY "shopkeeper_select_own_profile" ON public.shopkeeper_profiles
    FOR SELECT
    TO authenticated
    USING (auth.uid() = id);

-- Shopkeepers can UPDATE only their own permitted fields (not id, not role)
CREATE POLICY "shopkeeper_update_own_profile" ON public.shopkeeper_profiles
    FOR UPDATE
    TO authenticated
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- Customers cannot access shopkeeper profiles
CREATE POLICY "customer_no_access_shopkeeper" ON public.shopkeeper_profiles
    FOR ALL
    TO authenticated
    USING (false);

-- No direct INSERT or DELETE by users (handled by trigger)
-- INSERT is only via the trigger function with SECURITY DEFINER

-- ============================================================================
-- CUSTOMER PROFILES - RLS POLICIES
-- ============================================================================

-- Customers can SELECT only their own profile
CREATE POLICY "customer_select_own_profile" ON public.customer_profiles
    FOR SELECT
    TO authenticated
    USING (auth.uid() = id);

-- Customers can UPDATE only their own permitted fields (not id, not role)
CREATE POLICY "customer_update_own_profile" ON public.customer_profiles
    FOR UPDATE
    TO authenticated
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- Shopkeepers cannot access customer profiles
CREATE POLICY "shopkeeper_no_access_customer" ON public.customer_profiles
    FOR ALL
    TO authenticated
    USING (false);

-- No direct INSERT or DELETE by users (handled by trigger)

-- ============================================================================
-- COLUMN-LEVEL GRANTS FOR UPDATE (Restrict role and id changes)
-- ============================================================================

-- Shopkeepers can only update full_name, phone, shop_name
GRANT UPDATE (full_name, phone, shop_name) ON public.shopkeeper_profiles TO authenticated;

-- Customers can only update full_name, phone
GRANT UPDATE (full_name, phone) ON public.customer_profiles TO authenticated;

-- ============================================================================
-- TRIGGER FUNCTION: Automatic Profile Creation on User Signup
-- ============================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user_profile()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    user_role TEXT;
    user_full_name TEXT;
BEGIN
    -- Only act on INSERT
    IF TG_OP <> 'INSERT' THEN
        RETURN NEW;
    END IF;

    -- Read role from user metadata
    user_role := COALESCE(NEW.raw_user_meta_data->>'role', '');
    user_full_name := COALESCE(NEW.raw_user_meta_data->>'full_name', '');

    -- Validate role
    IF user_role NOT IN ('shopkeeper', 'customer') THEN
        RAISE EXCEPTION 'Invalid role: %. Role must be either ''shopkeeper'' or ''customer''.', user_role
            USING ERRCODE = 'check_violation';
    END IF;

    -- Insert into the appropriate profile table
    IF user_role = 'shopkeeper' THEN
        INSERT INTO public.shopkeeper_profiles (id, full_name, role, created_at, updated_at)
        VALUES (NEW.id, user_full_name, 'shopkeeper', NOW(), NOW())
        ON CONFLICT (id) DO NOTHING;
    ELSIF user_role = 'customer' THEN
        INSERT INTO public.customer_profiles (id, full_name, role, created_at, updated_at)
        VALUES (NEW.id, user_full_name, 'customer', NOW(), NOW())
        ON CONFLICT (id) DO NOTHING;
    END IF;

    RETURN NEW;
END;
$$;

-- ============================================================================
-- TRIGGER: Attach to auth.users
-- ============================================================================
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user_profile();

-- ============================================================================
-- UPDATED_AT TRIGGER FUNCTION
-- ============================================================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

-- ============================================================================
-- UPDATED_AT TRIGGERS FOR PROFILE TABLES
-- ============================================================================
DROP TRIGGER IF EXISTS update_shopkeeper_profiles_updated_at ON public.shopkeeper_profiles;
CREATE TRIGGER update_shopkeeper_profiles_updated_at
    BEFORE UPDATE ON public.shopkeeper_profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_customer_profiles_updated_at ON public.customer_profiles;
CREATE TRIGGER update_customer_profiles_updated_at
    BEFORE UPDATE ON public.customer_profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================================================
-- GRANTS FOR TRIGGER FUNCTION (if needed for service role)
-- ============================================================================
-- The trigger runs with SECURITY DEFINER as the function owner (typically postgres)
-- No additional grants needed for the trigger to work.

-- ============================================================================
-- VERIFICATION QUERIES (Run after migration to verify)
-- ============================================================================
-- SELECT * FROM public.shopkeeper_profiles;
-- SELECT * FROM public.customer_profiles;
-- SELECT * FROM auth.users;
-- SELECT proname, prosrc FROM pg_proc WHERE proname IN ('handle_new_user_profile', 'update_updated_at_column');
-- SELECT * FROM pg_trigger WHERE tgname IN ('on_auth_user_created', 'update_shopkeeper_profiles_updated_at', 'update_customer_profiles_updated_at');
-- SELECT * FROM pg_policies WHERE tablename IN ('shopkeeper_profiles', 'customer_profiles');