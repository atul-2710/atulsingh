import "server-only";

import { createClient } from "@supabase/supabase-js";

export function createPublicClient() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    throw new Error("Public Supabase configuration is missing.");
  }

  if (!key.startsWith("sb_publishable_")) {
    throw new Error("A Supabase publishable key is required.");
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
