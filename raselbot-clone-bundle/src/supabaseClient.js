export async function getSupabaseConfig() {
  try {
    const response = await fetch('/api/supabase-config');
    if (!response.ok) return { configured: false };
    return response.json();
  } catch {
    return { configured: false };
  }
}

export async function createSupabaseClient() {
  const config = await getSupabaseConfig();
  if (!config.configured || !window.supabase) return null;
  return window.supabase.createClient(config.url, config.anonKey);
}
