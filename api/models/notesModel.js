import { supabase } from "../config/supabase.js";

// Assumes a `notes` table in Supabase, e.g.:
//   id uuid primary key default gen_random_uuid(),
//   title text,
//   body text,
//   image_url text,
//   created_at timestamptz default now()

export async function getAllNotes() {
  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function createNote({ title, body, image_url }) {
  const { data, error } = await supabase
    .from("notes")
    .insert([{ title, body, image_url }])
    .select()
    .single();

  if (error) throw error;
  return data;
}
