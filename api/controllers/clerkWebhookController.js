import { Webhook } from "svix";
import { upsertProfile, deleteProfile } from "../models/profilesModel.js";

function getPrimaryEmail(user) {
  const primaryId = user.primary_email_address_id;
  const match = user.email_addresses?.find((entry) => entry.id === primaryId);
  return match?.email_address ?? user.email_addresses?.[0]?.email_address ?? null;
}

export async function handleClerkWebhook(req, res) {
  const secret = process.env.CLERK_WEBHOOK_SECRET;
  if (!secret) {
    return res.status(500).json({ error: "CLERK_WEBHOOK_SECRET is not configured" });
  }

  const svixId = req.headers["svix-id"];
  const svixTimestamp = req.headers["svix-timestamp"];
  const svixSignature = req.headers["svix-signature"];

  if (!svixId || !svixTimestamp || !svixSignature) {
    return res.status(400).json({ error: "Missing Svix headers" });
  }

  let event;
  try {
    const wh = new Webhook(secret);
    event = wh.verify(req.body, {
      "svix-id": svixId,
      "svix-timestamp": svixTimestamp,
      "svix-signature": svixSignature,
    });
  } catch (err) {
    return res.status(400).json({ error: `Webhook verification failed: ${err.message}` });
  }

  try {
    switch (event.type) {
      case "user.created":
      case "user.updated": {
        const user = event.data;
        await upsertProfile({
          id: user.id,
          email: getPrimaryEmail(user),
          first_name: user.first_name,
          last_name: user.last_name,
          image_url: user.image_url,
        });
        break;
      }
      case "user.deleted": {
        await deleteProfile(event.data.id);
        break;
      }
      default:
        break;
    }

    return res.json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
