import type {
  AdvisoryCase,
  CommunicationPreferences,
  DashboardOverview,
  NotificationItem,
  UserProfile,
} from "./types";

const SESSION_KEY = "debzero_demo_fallback_v1";

interface DemoState {
  signedIn: boolean;
  user: UserProfile;
  cases: AdvisoryCase[];
  notifications: NotificationItem[];
}

function daysAgo(d: number): string {
  return new Date(Date.now() - d * 24 * 60 * 60 * 1000).toISOString();
}

function buildInitialDemoState(): DemoState {
  const userId = "demo-user-01";
  const case1Id = "demo-case-01";
  const case2Id = "demo-case-02";

  return {
    signedIn: false,
    user: {
      id: userId,
      fullName: "Tariq Al Mansoori",
      email: "demo@debzero.ae",
      mobile: "+971 50 482 1930",
      role: "customer",
      emirate: "Dubai",
      emailVerified: true,
      mobileVerified: true,
      communicationPreferences: {
        emailUpdates: true,
        smsAlerts: true,
        whatsappAdvisory: false,
        monthlyInsights: true,
      },
      createdAt: daysAgo(14),
      updatedAt: daysAgo(1),
    },
    cases: [
      {
        id: case1Id,
        caseReference: "DZ-2026-DEMO01",
        customerId: userId,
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
            id: "demo-msg-1",
            senderRole: "system",
            senderName: "DebZero Advisory Desk",
            body: "Your confidential request (DZ-2026-DEMO01) has been received and assigned to Stage 1 intake review.",
            createdAt: daysAgo(6),
          },
          {
            id: "demo-msg-2",
            senderRole: "advisor",
            senderName: "Nadia K. · Senior Debt Advisor",
            body: "Welcome Tariq. We have completed your initial assessment and moved your case into Stage 2 (Plan Your Strategy). Please check off your preparation items when ready and share your preferred consultation window.",
            createdAt: daysAgo(1),
          },
        ],
        pendingActions: [
          {
            id: "demo-act-1",
            title: "Review initial commitment summary",
            description:
              "Confirm your active UAE credit card and personal finance monthly due dates are up to date.",
            completed: true,
            dueLabel: "Completed",
          },
          {
            id: "demo-act-2",
            title: "Prepare latest monthly bank statements",
            description:
              "Keep your last 3 months of statements accessible for our Stage 3 advisor walkthrough.",
            completed: false,
            dueLabel: "Before walkthrough",
          },
          {
            id: "demo-act-3",
            title: "Confirm preferred consultation slot (GST)",
            description:
              "Reply in the case message thread with convenient UAE weekday hours.",
            completed: false,
            dueLabel: "Within 48 hours",
          },
        ],
        history: [
          {
            id: "demo-hist-1",
            title: "Moved to Stage 2 — Plan Your Strategy",
            detail: "Initial case assessment completed by UAE advisory desk.",
            createdAt: daysAgo(1),
          },
          {
            id: "demo-hist-2",
            title: "Advisory request submitted",
            detail:
              "Debt Restructuring Advisory intake created (DZ-2026-DEMO01).",
            createdAt: daysAgo(6),
          },
        ],
        createdAt: daysAgo(6),
        updatedAt: daysAgo(1),
      },
      {
        id: case2Id,
        caseReference: "DZ-2026-DEMO02",
        customerId: userId,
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
            id: "demo-msg-3",
            senderRole: "system",
            senderName: "DebZero Advisory Desk",
            body: "Your confidential request (DZ-2026-DEMO02) is currently under Stage 1 review.",
            createdAt: daysAgo(2),
          },
        ],
        pendingActions: [
          {
            id: "demo-act-4",
            title: "List current revolving card utilization",
            description:
              "Note current balances and minimum due amounts across each card.",
            completed: false,
            dueLabel: "Before first review",
          },
        ],
        history: [
          {
            id: "demo-hist-3",
            title: "Advisory request submitted",
            detail:
              "Credit Consolidation Planning intake created (DZ-2026-DEMO02).",
            createdAt: daysAgo(2),
          },
        ],
        createdAt: daysAgo(2),
        updatedAt: daysAgo(2),
      },
    ],
    notifications: [
      {
        id: "demo-notif-1",
        userId,
        title: "Case DZ-2026-DEMO01 advanced to Stage 2",
        body: "Your Debt Restructuring Advisory request is now in Strategy Planning. Check your pending actions.",
        category: "case",
        caseId: case1Id,
        read: false,
        createdAt: daysAgo(1),
      },
      {
        id: "demo-notif-2",
        userId,
        title: "New advisor message on DZ-2026-DEMO01",
        body: "Nadia K. posted a message regarding your upcoming strategy walkthrough.",
        category: "advisory",
        caseId: case1Id,
        read: false,
        createdAt: daysAgo(1),
      },
    ],
  };
}

function loadState(): DemoState {
  if (typeof window === "undefined") return buildInitialDemoState();
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return buildInitialDemoState();
    return JSON.parse(raw) as DemoState;
  } catch {
    return buildInitialDemoState();
  }
}

function saveState(state: DemoState): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

const SERVICE_TITLES: Record<string, string> = {
  "debt-restructuring": "Debt Restructuring Advisory",
  "debt-settlement-advisory": "Debt Settlement Guidance",
  "credit-consolidation-planning": "Credit Consolidation Planning",
  "financial-wellness-coaching": "Financial Wellness & Recovery Planning",
  "general-assessment": "Comprehensive Financial Assessment",
};

export const demoFallback = {
  isActive(): boolean {
    return loadState().signedIn;
  },

  login(email: string, password: string): { user: UserProfile; token: string } | null {
    if (
      email.trim().toLowerCase() === "demo@debzero.ae" &&
      password === "Demo@1234"
    ) {
      const state = loadState();
      state.signedIn = true;
      saveState(state);
      return { user: state.user, token: "demo-local-session" };
    }
    return null;
  },

  logout(): void {
    const state = loadState();
    state.signedIn = false;
    saveState(state);
  },

  me(): { user: UserProfile } | null {
    const state = loadState();
    return state.signedIn ? { user: state.user } : null;
  },

  updateProfile(patch: {
    fullName?: string;
    mobile?: string;
    emirate?: string;
    communicationPreferences?: Partial<CommunicationPreferences>;
  }): { user: UserProfile } {
    const state = loadState();
    if (patch.fullName !== undefined) state.user.fullName = patch.fullName.trim();
    if (patch.mobile !== undefined) state.user.mobile = patch.mobile.trim();
    if (patch.emirate !== undefined) state.user.emirate = patch.emirate.trim();
    if (patch.communicationPreferences) {
      state.user.communicationPreferences = {
        ...state.user.communicationPreferences,
        ...patch.communicationPreferences,
      };
    }
    state.user.updatedAt = new Date().toISOString();
    saveState(state);
    return { user: state.user };
  },

  getOverview(): DashboardOverview {
    const state = loadState();
    const activeCases = state.cases.filter((c) => c.status !== "Resolved");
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
    const recentActivity = state.cases
      .flatMap((c) =>
        c.history.map((h) => ({
          ...h,
          caseId: c.id,
          caseReference: c.caseReference,
        }))
      )
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 8);

    return {
      stats: {
        totalCases: state.cases.length,
        activeCases: activeCases.length,
        pendingActionsCount: pendingActions.length,
        unreadNotificationsCount: state.notifications.filter((n) => !n.read).length,
      },
      latestCase: activeCases[0] ?? state.cases[0] ?? null,
      cases: state.cases,
      pendingActions: pendingActions.slice(0, 6),
      recentActivity,
      notifications: state.notifications.slice(0, 5),
    };
  },

  listCases(): { cases: AdvisoryCase[] } {
    return { cases: loadState().cases };
  },

  getCase(id: string): { case: AdvisoryCase } | null {
    const found = loadState().cases.find((c) => c.id === id);
    return found ? { case: found } : null;
  },

  createCase(payload: {
    serviceSlug: string;
    emirate: string;
    commitmentBand: string;
    preferredContactMethod: "Email" | "Phone" | "Secure Portal";
    summary: string;
  }): { case: AdvisoryCase } {
    const state = loadState();
    const now = new Date().toISOString();
    const ref = `DZ-${new Date().getFullYear()}-${Math.random().toString(16).slice(2, 8).toUpperCase()}`;
    const serviceTitle =
      SERVICE_TITLES[payload.serviceSlug] || "Debt Advisory Assessment";
    const created: AdvisoryCase = {
      id: `demo-case-${Date.now()}`,
      caseReference: ref,
      customerId: state.user.id,
      serviceSlug: payload.serviceSlug,
      serviceTitle,
      emirate: payload.emirate,
      commitmentBand: payload.commitmentBand,
      preferredContactMethod: payload.preferredContactMethod,
      summary: payload.summary,
      status: "Submitted",
      currentStageIndex: 0,
      stages: [
        {
          key: "assess",
          label: "Assess Your Case",
          description:
            "Confidential intake review of your submitted overview and financial priorities.",
          state: "current",
          updatedAt: now,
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
          id: `msg-${Date.now()}`,
          senderRole: "system",
          senderName: "DebZero Advisory Desk",
          body: `Your confidential request (${ref}) has been logged for initial assessment.`,
          createdAt: now,
        },
      ],
      pendingActions: [
        {
          id: `act-${Date.now()}`,
          title: "Prepare a summary of active UAE commitments",
          description:
            "Keep recent credit card, personal loan, or finance statements accessible for your review.",
          completed: false,
          dueLabel: "Before first review",
        },
      ],
      history: [
        {
          id: `hist-${Date.now()}`,
          title: "Advisory request submitted",
          detail: `${serviceTitle} intake created (${ref}).`,
          createdAt: now,
        },
      ],
      createdAt: now,
      updatedAt: now,
    };
    state.cases.unshift(created);
    state.notifications.unshift({
      id: `notif-${Date.now()}`,
      userId: state.user.id,
      title: `Request ${ref} received`,
      body: `Your ${serviceTitle} request is now in Stage 1 (Assess Your Case).`,
      category: "case",
      caseId: created.id,
      read: false,
      createdAt: now,
    });
    saveState(state);
    return { case: created };
  },

  addCaseMessage(id: string, body: string): { case: AdvisoryCase } | null {
    const state = loadState();
    const found = state.cases.find((c) => c.id === id);
    if (!found) return null;
    const now = new Date().toISOString();
    found.messages.push({
      id: `msg-${Date.now()}`,
      senderRole: "customer",
      senderName: state.user.fullName,
      body,
      createdAt: now,
    });
    found.history.unshift({
      id: `hist-${Date.now()}`,
      title: "Customer update added",
      detail: "You sent a secure message regarding this advisory request.",
      createdAt: now,
    });
    found.updatedAt = now;
    saveState(state);
    return { case: found };
  },

  toggleCaseAction(
    caseId: string,
    actionId: string,
    completed: boolean
  ): { case: AdvisoryCase } | null {
    const state = loadState();
    const found = state.cases.find((c) => c.id === caseId);
    if (!found) return null;
    const act = found.pendingActions.find((a) => a.id === actionId);
    if (!act) return null;
    act.completed = completed;
    found.history.unshift({
      id: `hist-${Date.now()}`,
      title: completed ? "Checklist item completed" : "Checklist item reopened",
      detail: act.title,
      createdAt: new Date().toISOString(),
    });
    found.updatedAt = new Date().toISOString();
    saveState(state);
    return { case: found };
  },

  listNotifications(): { notifications: NotificationItem[] } {
    return { notifications: loadState().notifications };
  },

  markNotificationRead(id: string): void {
    const state = loadState();
    const n = state.notifications.find((item) => item.id === id);
    if (n) n.read = true;
    saveState(state);
  },

  markAllNotificationsRead(): void {
    const state = loadState();
    for (const n of state.notifications) n.read = true;
    saveState(state);
  },
};
