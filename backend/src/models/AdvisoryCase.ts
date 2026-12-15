import mongoose, { Schema, type Document } from "mongoose";

export type CaseStatus =
  | "Submitted"
  | "Under Review"
  | "Strategy Planning"
  | "Advisory Active"
  | "External Coordination"
  | "Resolved";

export type StageState = "completed" | "current" | "pending";

export interface CaseStage {
  key: string;
  label: string;
  description: string;
  state: StageState;
  updatedAt?: string;
}

export interface CaseMessage {
  id: string;
  senderRole: "customer" | "advisor" | "system";
  senderName: string;
  body: string;
  createdAt: string;
}

export interface CaseActionItem {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  dueLabel?: string;
}

export interface CaseHistoryEvent {
  id: string;
  title: string;
  detail: string;
  createdAt: string;
}

export interface AdvisoryCaseRecord {
  id: string;
  caseReference: string;
  customerId: string;
  serviceSlug: string;
  serviceTitle: string;
  emirate: string;
  commitmentBand: string;
  preferredContactMethod: "Email" | "Phone" | "Secure Portal";
  summary: string;
  status: CaseStatus;
  currentStageIndex: number;
  stages: CaseStage[];
  messages: CaseMessage[];
  pendingActions: CaseActionItem[];
  history: CaseHistoryEvent[];
  assignedAdvisorId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdvisoryCaseDocument
  extends Omit<AdvisoryCaseRecord, "id" | "createdAt" | "updatedAt">,
    Document {
  createdAt: Date;
  updatedAt: Date;
}

const AdvisoryCaseSchema = new Schema<AdvisoryCaseDocument>(
  {
    caseReference: { type: String, required: true, unique: true, index: true },
    customerId: { type: String, required: true, index: true },
    serviceSlug: { type: String, required: true },
    serviceTitle: { type: String, required: true },
    emirate: { type: String, required: true, default: "Dubai" },
    commitmentBand: { type: String, required: true },
    preferredContactMethod: {
      type: String,
      enum: ["Email", "Phone", "Secure Portal"],
      default: "Secure Portal",
    },
    summary: { type: String, required: true, maxlength: 2000 },
    status: {
      type: String,
      enum: [
        "Submitted",
        "Under Review",
        "Strategy Planning",
        "Advisory Active",
        "External Coordination",
        "Resolved",
      ],
      default: "Submitted",
    },
    currentStageIndex: { type: Number, default: 0 },
    stages: [
      {
        key: String,
        label: String,
        description: String,
        state: { type: String, enum: ["completed", "current", "pending"] },
        updatedAt: String,
      },
    ],
    messages: [
      {
        id: String,
        senderRole: { type: String, enum: ["customer", "advisor", "system"] },
        senderName: String,
        body: String,
        createdAt: String,
      },
    ],
    pendingActions: [
      {
        id: String,
        title: String,
        description: String,
        completed: Boolean,
        dueLabel: String,
      },
    ],
    history: [
      {
        id: String,
        title: String,
        detail: String,
        createdAt: String,
      },
    ],
    assignedAdvisorId: { type: String, default: null },
  },
  { timestamps: true }
);

export const AdvisoryCaseModel =
  mongoose.models.AdvisoryCase ||
  mongoose.model<AdvisoryCaseDocument>("AdvisoryCase", AdvisoryCaseSchema);

export function buildInitialCaseStages(nowIso: string): CaseStage[] {
  return [
    {
      key: "assess",
      label: "Assess Your Case",
      description:
        "Confidential intake review of your submitted overview and financial priorities.",
      state: "current",
      updatedAt: nowIso,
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
  ];
}
