import { supabase } from "../config/supabase.js";

export async function upsertProfile({
  id,
  email,
  first_name,
  last_name,
  image_url,
}) {
  const { data, error } = await supabase
    .from("profiles")
    .upsert(
      {
        id,
        email,
        first_name,
        last_name,
        image_url,
      },
      { onConflict: "id" }
    )
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteProfile(id) {
  const { error } = await supabase.from("profiles").delete().eq("id", id);
  if (error) throw error;
}
