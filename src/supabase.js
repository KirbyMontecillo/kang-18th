import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = url && key ? createClient(url, key) : null;

// Saves to Supabase; if env vars are missing, falls back to localStorage so the form still works in dev.
export async function saveRsvp(row) {
  if (supabase) {
    const { error } = await supabase.from("rsvps").insert(row);
    if (error) throw error;
    return;
  }
  const all = JSON.parse(localStorage.getItem("rsvps") || "[]");
  all.push({ ...row, created_at: new Date().toISOString() });
  localStorage.setItem("rsvps", JSON.stringify(all));
}
