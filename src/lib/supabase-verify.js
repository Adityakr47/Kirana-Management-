/**
 * Verifies Supabase connection by making a simple request to the REST API.
 * This works without requiring any database tables.
 * Only runs in development environment.
 */
export async function verifySupabaseConnection() {
  if (import.meta.env.PROD) {
    return { success: true, message: 'Production environment - skipping connection check' };
  }

  if (!import.meta.env.VITE_SUPABASE_URL || !(import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY)) {
    return { success: false, message: 'Supabase environment variables not configured' };
  }

  try {
    const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/rest/v1/`, {
      method: 'HEAD',
      headers: {
        apikey: import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
      },
    });

    if (response.ok || response.status === 401 || response.status === 403) {
      // 401/403 means the endpoint is reachable but auth failed (expected for anon key without table access)
      return { success: true, message: 'Supabase connection verified' };
    }

    return { success: false, message: `Supabase connection failed: ${response.status} ${response.statusText}` };
  } catch (error) {
    return { success: false, message: `Supabase connection error: ${error.message}` };
  }
}