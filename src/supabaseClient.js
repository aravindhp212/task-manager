import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://awczpeomwlidzhygqyme.supabase.co";
const supabaseAnonKey = "sb_publishable_6AJ0Y6NcEs_9O_M_LDs06A_s4loeJTK";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
