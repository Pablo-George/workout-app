import { Router } from "express";
import { apiAuth, currentUser } from "../middleware/auth.js";
import { handler, sendData } from "../lib/respond.js";

const router = Router();

/** Returns the signed-in user's basic profile (name/picture). */
router.get(
  "/me",
  apiAuth,
  handler(async (req, res) => {
    const user = currentUser(req);
    sendData(res, { userId: user.userId, displayName: user.displayName, pictureUrl: user.pictureUrl });
  })
);

export default router;
