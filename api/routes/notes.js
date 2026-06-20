import { Router } from "express";
import { requireAuth } from "../middleware/clerkAuth.js";
import { listNotes, addNote } from "../controllers/notesController.js";

const router = Router();

router.get("/", requireAuth, listNotes);
router.post("/", requireAuth, addNote);

export default router;
