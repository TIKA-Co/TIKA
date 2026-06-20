import { supabase } from "../config/supabase.js";

export async function getAllNotes(userId) {
  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function createNote(userId, { title, body, image_url }) {
  const { data, error } = await supabase
    .from("notes")
    .insert([{ user_id: userId, title, body, image_url }])
    .select()
    .single();

  if (error) throw error;
  return data;
}
