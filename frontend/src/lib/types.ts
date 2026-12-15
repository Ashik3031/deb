export type UserRole = "customer" | "advisor" | "admin";

export interface CommunicationPreferences {
  emailUpdates: boolean;
  smsAlerts: boolean;
  whatsappAdvisory: boolean;
  monthlyInsights: boolean;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  role: UserRole;
  emirate: string;
  emailVerified: boolean;
  mobileVerified: boolean;
  communicationPreferences: CommunicationPreferences;
  createdAt: string;
  updatedAt: string;
}

export type CaseStatus =
  | "Submitted"
  | "Under Review"
  | "Strategy Planning"
  | "Advisory Active"
  | "External Coordination"
  | "Resolved";

export interface CaseStage {
  key: string;
  label: string;
  description: string;
  state: "completed" | "current" | "pending";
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
  caseId?: string;
  caseReference?: string;
  serviceTitle?: string;
}

export interface CaseHistoryEvent {
  id: string;
  title: string;
  detail: string;
  createdAt: string;
  caseId?: string;
  caseReference?: string;
}

export interface AdvisoryCase {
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
  createdAt: string;
  updatedAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  body: string;
  category: "case" | "account" | "advisory";
  caseId?: string | null;
  read: boolean;
  createdAt: string;
}

export interface DashboardOverview {
  stats: {
    totalCases: number;
    activeCases: number;
    pendingActionsCount: number;
    unreadNotificationsCount: number;
  };
  latestCase: AdvisoryCase | null;
  cases: AdvisoryCase[];
  pendingActions: CaseActionItem[];
  recentActivity: CaseHistoryEvent[];
  notifications: NotificationItem[];
}
