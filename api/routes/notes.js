import { Router } from "express";
import { listNotes, addNote } from "../controllers/notesController.js";

const router = Router();

router.get("/", listNotes);
router.post("/", addNote);

export default router;
