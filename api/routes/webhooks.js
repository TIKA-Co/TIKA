import { Router } from "express";
import { handleClerkWebhook } from "../controllers/clerkWebhookController.js";

const router = Router();

router.post("/clerk", handleClerkWebhook);

export default router;
