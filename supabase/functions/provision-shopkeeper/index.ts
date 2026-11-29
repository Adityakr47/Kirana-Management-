// import { serve } from "std/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

interface ProvisionRequest {
  user_id: string;
}

function errorResponse(message: string, status = 400) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function successResponse(data: Record<string, unknown>) {
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("OK", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return errorResponse("Method not allowed", 405);
  }

  // Initialize Supabase Admin client with service role
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!supabaseUrl || !serviceRoleKey) {
    console.error("Missing Supabase environment variables");
    return errorResponse("Server configuration error", 500);
  }

  const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  });

  try {
    const body: ProvisionRequest = await req.json();
    const { user_id } = body;

    // Validate input
    if (!user_id || typeof user_id !== "string") {
      return errorResponse("Missing or invalid user_id");
    }

    // 1. Fetch user with service role (bypasses RLS)
    const { data: { user }, error: userError } = await supabaseAdmin.auth.admin.getUserById(user_id);

    if (userError || !user) {
      console.error("User lookup failed:", userError?.message);
      return errorResponse("User not found", 404);
    }

    // 2. ENFORCE EMAIL VERIFICATION
    if (!user.email_confirmed_at) {
      return errorResponse("Email verification required before provisioning", 403);
    }

    if (!user.email) {
      return errorResponse("User has no email address", 400);
    }

    // 3. Set TRUSTED role in app_metadata (immutable by user)
    // This is the authoritative source for role-based access
    const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(user_id, {
      app_metadata: { role: "shopkeeper" },
    });

    if (updateError) {
      console.error("Failed to update app_metadata:", updateError.message);
      return errorResponse("Failed to assign shopkeeper role", 500);
    }

    // 4. Create shopkeeper profile with constrained role
    // Using service role bypasses RLS for this initial creation
    const { error: profileError } = await supabaseAdmin
      .from("shopkeeper_profiles")
      .upsert(
        {
          id: user_id,
          email: user.email,
          role: "shopkeeper",
        },
        { onConflict: "id" }
      );

    if (profileError) {
      console.error("Profile creation failed:", profileError.message);
      // Don't fail if profile already exists (idempotent)
      if (profileError.code !== "23505") {
        return errorResponse("Failed to create shopkeeper profile", 500);
      }
    }

    console.log(`Successfully provisioned shopkeeper: ${user_id} (${user.email})`);

    return successResponse({
      success: true,
      message: "Shopkeeper provisioned successfully",
      user_id,
    });
  } catch (err) {
    console.error("Provisioning error:", err);
    return errorResponse("Internal server error", 500);
  }
});