import { createClient } from "@supabase/supabase-js";
import config from "../config/config";

if (!config.supabaseUrl || !config.supabaseKey) {
  throw new Error("Missing Supabase credentials in environment variables");
}

const supabase = createClient(config.supabaseUrl, config.supabaseKey);

export default supabase;
