// lib/supabaseClient.ts
// Supabase client setup for the Lotus Next.js project
// This file exports a reusable Supabase client instance.

import { createClient } from "@supabase/supabase-js";

// Environment variables (NEXT_PUBLIC_ prefix makes them available on the client side)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  // Fail fast during development if env vars are missing.
  throw new Error("Supabase environment variables are not set. Please define NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
