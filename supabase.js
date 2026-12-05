
// KONEKSI SUPABASE WEBSITE SMAN 10 TORAJA UTARA

const SUPABASE_URL = "sb_publishable_CYAZoAzaai54rmszzsgPzw_C4HS5ThK";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_CYAZoAzaai54rmszzsgPzw_C4HS5ThK";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

window.db = db;
