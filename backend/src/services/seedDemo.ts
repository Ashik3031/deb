import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { env } from "../config/env.js";
import { repository } from "./repository.js";

export const DEMO_CREDENTIALS = {
  email: "demo@debzero.ae",
  password: "Demo@1234",
  fullName: "Tariq Al Mansoori",
  mobile: "+971 50 482 1930",
  emirate: "Dubai",
};

/**
 * Idempotently creates a development-only demo customer account with sample
 * advisory cases and notifications so all Customer Portal pages can be tested
 * immediately after signing in. Never runs in production.
 */
export async function ensureDemoAccount(): Promise<void> {
  if (env.nodeEnv === "production") return;

  const existing = await repository.findUserByEmail(DEMO_CREDENTIALS.email);
  if (existing) return;

  const passwordHash = await bcrypt.hash(DEMO_CREDENTIALS.password, 10);
  const user = await repository.createUser({
    fullName: DEMO_CREDENTIALS.fullName,
    email: DEMO_CREDENTIALS.email,
    mobile: DEMO_CREDENTIALS.mobile,
    emirate: DEMO_CREDENTIALS.emirate,
    passwordHash,
  });

  const now = new Date();
  const daysAgo = (d: number) =>
    new Date(now.getTime() - d * 24 * 60 * 60 * 1000).toISOString();

  const case1 = await repository.createCase({
    caseReference: "DZ-2026-DEMO01",
    customerId: user.id,
    serviceSlug: "debt-restructuring",
    serviceTitle: "Debt Restructuring Advisory",
    emirate: "Dubai",
    commitmentBand: "AED 150,000 – AED 350,000",
    preferredContactMethod: "Secure Portal",
    summary:
      "Managing three UAE credit cards and one personal finance facility. Looking for a structured monthly restructuring plan aligned with current cash flow.",
    status: "Strategy Planning",
    currentStageIndex: 1,
    stages: [
      {
        key: "assess",
        label: "Assess Your Case",
        description:
          "Confidential intake review of your submitted overview and financial priorities.",
        state: "completed",
        updatedAt: daysAgo(5),
      },
      {
        key: "strategy",
        label: "Plan Your Strategy",
        description:
          "Structured assessment of realistic options tailored to your UAE commitments.",
        state: "current",
        updatedAt: daysAgo(1),
      },
      {
        key: "advisory",
        label: "Professional Advisory",
        description:
          "Dedicated advisor walkthrough of recommended next steps and documentation readiness.",
        state: "pending",
      },
      {
        key: "coordination",
        label: "External Coordination",
        description:
          "Guided preparation and structured coordination support where applicable.",
        state: "pending",
      },
      {
        key: "resolution",
        label: "Resolution & Next Steps",
        description:
          "Long-term clarity milestones and ongoing financial wellness checkpoints.",
        state: "pending",
      },
    ],
    messages: [
      {
        id: crypto.randomUUID(),
        senderRole: "system",
        senderName: "DebZero Advisory Desk",
        body: "Your confidential request (DZ-2026-DEMO01) has been received and assigned to Stage 1 intake review.",
        createdAt: daysAgo(6),
      },
      {
        id: crypto.randomUUID(),
        senderRole: "advisor",
        senderName: "Nadia K. · Senior Debt Advisor",
        body: "Welcome Tariq. We have completed your initial assessment and moved your case into Stage 2 (Plan Your Strategy). Please check off your preparation items when ready and share your preferred consultation window.",
        createdAt: daysAgo(1),
      },
    ],
    pendingActions: [
      {
        id: crypto.randomUUID(),
        title: "Review initial commitment summary",
        description:
          "Confirm your active UAE credit card and personal finance monthly due dates are up to date.",
        completed: true,
        dueLabel: "Completed",
      },
      {
        id: crypto.randomUUID(),
        title: "Prepare latest monthly bank statements",
        description:
          "Keep your last 3 months of statements accessible for our Stage 3 advisor walkthrough.",
        completed: false,
        dueLabel: "Before walkthrough",
      },
      {
        id: crypto.randomUUID(),
        title: "Confirm preferred consultation slot (GST)",
        description:
          "Reply in the case message thread with convenient UAE weekday hours.",
        completed: false,
        dueLabel: "Within 48 hours",
      },
    ],
    history: [
      {
        id: crypto.randomUUID(),
        title: "Moved to Stage 2 — Plan Your Strategy",
        detail: "Initial case assessment completed by UAE advisory desk.",
        createdAt: daysAgo(1),
      },
      {
        id: crypto.randomUUID(),
        title: "Advisory request submitted",
        detail: "Debt Restructuring Advisory intake created (DZ-2026-DEMO01).",
        createdAt: daysAgo(6),
      },
    ],
    assignedAdvisorId: null,
  });

  await repository.createCase({
    caseReference: "DZ-2026-DEMO02",
    customerId: user.id,
    serviceSlug: "credit-consolidation-planning",
    serviceTitle: "Credit Consolidation Planning",
    emirate: "Dubai",
    commitmentBand: "AED 50,000 – AED 150,000",
    preferredContactMethod: "Email",
    summary:
      "Exploring whether consolidating revolving credit card balances into a single structured payoff plan reduces monthly pressure.",
    status: "Under Review",
    currentStageIndex: 0,
    stages: [
      {
        key: "assess",
        label: "Assess Your Case",
        description:
          "Confidential intake review of your submitted overview and financial priorities.",
        state: "current",
        updatedAt: daysAgo(2),
      },
      {
        key: "strategy",
        label: "Plan Your Strategy",
        description:
          "Structured assessment of realistic options tailored to your UAE commitments.",
        state: "pending",
      },
      {
        key: "advisory",
        label: "Professional Advisory",
        description:
          "Dedicated advisor walkthrough of recommended next steps and documentation readiness.",
        state: "pending",
      },
      {
        key: "coordination",
        label: "External Coordination",
        description:
          "Guided preparation and structured coordination support where applicable.",
        state: "pending",
      },
      {
        key: "resolution",
        label: "Resolution & Next Steps",
        description:
          "Long-term clarity milestones and ongoing financial wellness checkpoints.",
        state: "pending",
      },
    ],
    messages: [
      {
        id: crypto.randomUUID(),
        senderRole: "system",
        senderName: "DebZero Advisory Desk",
        body: "Your confidential request (DZ-2026-DEMO02) is currently under Stage 1 review.",
        createdAt: daysAgo(2),
      },
    ],
    pendingActions: [
      {
        id: crypto.randomUUID(),
        title: "List current revolving card utilization",
        description:
          "Note current balances and minimum due amounts across each card.",
        completed: false,
        dueLabel: "Before first review",
      },
    ],
    history: [
      {
        id: crypto.randomUUID(),
        title: "Advisory request submitted",
        detail: "Credit Consolidation Planning intake created (DZ-2026-DEMO02).",
        createdAt: daysAgo(2),
      },
    ],
    assignedAdvisorId: null,
  });

  await repository.createNotification({
    userId: user.id,
    title: "Case DZ-2026-DEMO01 advanced to Stage 2",
    body: "Your Debt Restructuring Advisory request is now in Strategy Planning. Check your pending actions.",
    category: "case",
    caseId: case1.id,
    read: false,
  });

  await repository.createNotification({
    userId: user.id,
    title: "New advisor message on DZ-2026-DEMO01",
    body: "Nadia K. posted a message regarding your upcoming strategy walkthrough.",
    category: "advisory",
    caseId: case1.id,
    read: false,
  });

  console.log(
    `[DebZero API] Demo customer ready -> ${DEMO_CREDENTIALS.email} / ${DEMO_CREDENTIALS.password}`
  );
}
