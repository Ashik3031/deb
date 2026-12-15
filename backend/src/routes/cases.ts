import { Router } from "express";
import crypto from "node:crypto";
import { z } from "zod";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth.js";
import { repository } from "../services/repository.js";
import { buildInitialCaseStages } from "../models/AdvisoryCase.js";

const router = Router();

const SERVICE_MAP: Record<string, string> = {
  "debt-restructuring": "Debt Restructuring Advisory",
  "debt-settlement-advisory": "Debt Settlement Guidance",
  "credit-consolidation-planning": "Credit Consolidation Planning",
  "financial-wellness-coaching": "Financial Wellness & Recovery Planning",
  "general-assessment": "Comprehensive Financial Assessment",
};

const createCaseSchema = z.object({
  serviceSlug: z.string().trim().min(2).max(80),
  emirate: z.string().trim().min(2).max(50).default("Dubai"),
  commitmentBand: z.string().trim().min(2).max(80),
  preferredContactMethod: z
    .enum(["Email", "Phone", "Secure Portal"])
    .default("Secure Portal"),
  summary: z
    .string()
    .trim()
    .min(15, "Please provide a brief overview (at least 15 characters).")
    .max(2000),
});

const messageSchema = z.object({
  body: z
    .string()
    .trim()
    .min(2, "Message cannot be empty.")
    .max(1500, "Message is too long."),
});

const actionToggleSchema = z.object({
  completed: z.boolean(),
});

function generateCaseReference(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `DZ-${year}-${suffix}`;
}

router.use(requireAuth);

router.get("/overview", async (req: AuthenticatedRequest, res, next) => {
  try {
    const userId = req.user!.sub;
    const [cases, notifications] = await Promise.all([
      repository.listCasesByCustomer(userId),
      repository.listNotifications(userId),
    ]);

    const activeCases = cases.filter((c) => c.status !== "Resolved");
    const pendingActions = activeCases.flatMap((c) =>
      c.pendingActions
        .filter((a) => !a.completed)
        .map((a) => ({
          ...a,
          caseId: c.id,
          caseReference: c.caseReference,
          serviceTitle: c.serviceTitle,
        }))
    );

    const recentActivity = cases
      .flatMap((c) =>
        c.history.map((h) => ({
          ...h,
          caseId: c.id,
          caseReference: c.caseReference,
        }))
      )
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 8);

    res.json({
      stats: {
        totalCases: cases.length,
        activeCases: activeCases.length,
        pendingActionsCount: pendingActions.length,
        unreadNotificationsCount: notifications.filter((n) => !n.read).length,
      },
      latestCase: activeCases[0] ?? cases[0] ?? null,
      cases,
      pendingActions: pendingActions.slice(0, 6),
      recentActivity,
      notifications: notifications.slice(0, 5),
    });
  } catch (err) {
    next(err);
  }
});

router.get("/", async (req: AuthenticatedRequest, res, next) => {
  try {
    const cases = await repository.listCasesByCustomer(req.user!.sub);
    res.json({ cases });
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req: AuthenticatedRequest, res, next) => {
  try {
    const parsed = createCaseSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid advisory request.",
      });
      return;
    }

    const user = await repository.findUserById(req.user!.sub);
    if (!user) {
      res.status(401).json({ error: "Account not found." });
      return;
    }

    const now = new Date().toISOString();
    const caseReference = generateCaseReference();
    const serviceTitle =
      SERVICE_MAP[parsed.data.serviceSlug] || "Debt Advisory Assessment";

    const created = await repository.createCase({
      caseReference,
      customerId: user.id,
      serviceSlug: parsed.data.serviceSlug,
      serviceTitle,
      emirate: parsed.data.emirate,
      commitmentBand: parsed.data.commitmentBand,
      preferredContactMethod: parsed.data.preferredContactMethod,
      summary: parsed.data.summary,
      status: "Submitted",
      currentStageIndex: 0,
      stages: buildInitialCaseStages(now),
      messages: [
        {
          id: crypto.randomUUID(),
          senderRole: "system",
          senderName: "DebZero Advisory Desk",
          body: `Your confidential request (${caseReference}) has been logged for initial assessment. An advisor will review your overview and respond via your preferred channel.`,
          createdAt: now,
        },
      ],
      pendingActions: [
        {
          id: crypto.randomUUID(),
          title: "Prepare a summary of active UAE commitments",
          description:
            "Keep recent credit card, personal loan, or finance statements accessible for your first advisor conversation.",
          completed: false,
          dueLabel: "Before first review",
        },
        {
          id: crypto.randomUUID(),
          title: "Confirm your preferred consultation availability",
          description:
            "Reply in the case message thread with convenient UAE weekday hours for an advisor callback.",
          completed: false,
          dueLabel: "Within 48 hours",
        },
      ],
      history: [
        {
          id: crypto.randomUUID(),
          title: "Advisory request submitted",
          detail: `${serviceTitle} intake created (${caseReference}).`,
          createdAt: now,
        },
      ],
      assignedAdvisorId: null,
    });

    await repository.createNotification({
      userId: user.id,
      title: `Request ${caseReference} received`,
      body: `Your ${serviceTitle} request is now in Stage 1 (Assess Your Case).`,
      category: "case",
      caseId: created.id,
      read: false,
    });

    res.status(201).json({ case: created });
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req: AuthenticatedRequest, res, next) => {
  try {
    const found = await repository.findCaseByIdForCustomer(
      String(req.params.id),
      req.user!.sub
    );
    if (!found) {
      res.status(404).json({ error: "Advisory case not found." });
      return;
    }
    res.json({ case: found });
  } catch (err) {
    next(err);
  }
});

router.post("/:id/messages", async (req: AuthenticatedRequest, res, next) => {
  try {
    const parsed = messageSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid message.",
      });
      return;
    }

    const user = await repository.findUserById(req.user!.sub);
    if (!user) {
      res.status(401).json({ error: "Account not found." });
      return;
    }

    const updated = await repository.addCaseMessage(
      String(req.params.id),
      user.id,
      {
        id: crypto.randomUUID(),
        senderRole: "customer",
        senderName: user.fullName,
        body: parsed.data.body,
        createdAt: new Date().toISOString(),
      }
    );

    if (!updated) {
      res.status(404).json({ error: "Advisory case not found." });
      return;
    }

    res.status(201).json({ case: updated });
  } catch (err) {
    next(err);
  }
});

router.patch(
  "/:id/actions/:actionId",
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const parsed = actionToggleSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: "Invalid action update." });
        return;
      }

      const updated = await repository.toggleCaseAction(
        String(req.params.id),
        req.user!.sub,
        String(req.params.actionId),
        parsed.data.completed
      );

      if (!updated) {
        res.status(404).json({ error: "Case or action item not found." });
        return;
      }

      res.json({ case: updated });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
