import { getAuth } from "@clerk/express";
import { getAllNotes, createNote } from "../models/notesModel.js";

export async function listNotes(req, res) {
  try {
    const { userId } = getAuth(req);
    const notes = await getAllNotes(userId);
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function addNote(req, res) {
  try {
    const { userId } = getAuth(req);
    const { title, body, image_url } = req.body;

    if (!title) {
      return res.status(400).json({ error: "title is required" });
    }

    const note = await createNote(userId, { title, body, image_url });
    res.status(201).json(note);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
