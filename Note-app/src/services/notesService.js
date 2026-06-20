import { apiFetch } from "./apiClient.js";

export function getNotes(getToken) {
  return apiFetch("/api/notes", { getToken });
}

export function createNote(getToken, note) {
  return apiFetch("/api/notes", {
    getToken,
    method: "POST",
    body: JSON.stringify(note),
  });
}
