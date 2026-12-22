import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://wykejjbmbdmtbjndogtj.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind5a2VqamJtYmRtdGJqbmRvZ3RqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxMDQ1MTUsImV4cCI6MjExMTY4MDUxNX0.8quv2IvdM7yb1pEdEtn8hgMYs1fC04b8GE1Zacja4rI";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
