import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

export const isDbConfigured = !!(supabaseUrl && supabaseAnonKey);

export const supabase = isDbConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;
