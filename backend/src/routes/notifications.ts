import { Router } from "express";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth.js";
import { repository } from "../services/repository.js";

const router = Router();

router.use(requireAuth);

router.get("/", async (req: AuthenticatedRequest, res, next) => {
  try {
    const notifications = await repository.listNotifications(req.user!.sub);
    res.json({ notifications });
  } catch (err) {
    next(err);
  }
});

router.patch("/:id/read", async (req: AuthenticatedRequest, res, next) => {
  try {
    const ok = await repository.markNotificationRead(
      String(req.params.id),
      req.user!.sub
    );
    if (!ok) {
      res.status(404).json({ error: "Notification not found." });
      return;
    }
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

router.post("/read-all", async (req: AuthenticatedRequest, res, next) => {
  try {
    await repository.markAllNotificationsRead(req.user!.sub);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
