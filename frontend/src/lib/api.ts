import type {
  AdvisoryCase,
  CommunicationPreferences,
  DashboardOverview,
  NotificationItem,
  UserProfile,
} from "./types";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(
      data?.error || "Unable to complete request. Please try again.",
      res.status
    );
  }
  return data as T;
}

export const api = {
  // Auth
  register(payload: {
    fullName: string;
    email: string;
    mobile: string;
    emirate: string;
    password: string;
  }) {
    return request<{ user: UserProfile; token: string }>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  login(payload: { email: string; password: string }) {
    return request<{ user: UserProfile; token: string }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  logout() {
    return request<{ ok: boolean }>("/api/auth/logout", { method: "POST" });
  },

  me() {
    return request<{ user: UserProfile }>("/api/auth/me", { method: "GET" });
  },

  updateProfile(payload: {
    fullName?: string;
    mobile?: string;
    emirate?: string;
    communicationPreferences?: Partial<CommunicationPreferences>;
  }) {
    return request<{ user: UserProfile }>("/api/auth/profile", {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  changePassword(payload: { currentPassword: string; newPassword: string }) {
    return request<{ ok: boolean; message: string }>("/api/auth/password", {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  forgotPassword(email: string) {
    return request<{ ok: boolean; message: string; devResetToken?: string }>(
      "/api/auth/forgot-password",
      {
        method: "POST",
        body: JSON.stringify({ email }),
      }
    );
  },

  resetPassword(payload: { token: string; newPassword: string }) {
    return request<{ ok: boolean; message: string }>("/api/auth/reset-password", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  // Cases
  getOverview() {
    return request<DashboardOverview>("/api/cases/overview", { method: "GET" });
  },

  listCases() {
    return request<{ cases: AdvisoryCase[] }>("/api/cases", { method: "GET" });
  },

  createCase(payload: {
    serviceSlug: string;
    emirate: string;
    commitmentBand: string;
    preferredContactMethod: "Email" | "Phone" | "Secure Portal";
    summary: string;
  }) {
    return request<{ case: AdvisoryCase }>("/api/cases", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  getCase(id: string) {
    return request<{ case: AdvisoryCase }>(`/api/cases/${id}`, { method: "GET" });
  },

  addCaseMessage(id: string, body: string) {
    return request<{ case: AdvisoryCase }>(`/api/cases/${id}/messages`, {
      method: "POST",
      body: JSON.stringify({ body }),
    });
  },

  toggleCaseAction(caseId: string, actionId: string, completed: boolean) {
    return request<{ case: AdvisoryCase }>(
      `/api/cases/${caseId}/actions/${actionId}`,
      {
        method: "PATCH",
        body: JSON.stringify({ completed }),
      }
    );
  },

  // Notifications
  listNotifications() {
    return request<{ notifications: NotificationItem[] }>("/api/notifications", {
      method: "GET",
    });
  },

  markNotificationRead(id: string) {
    return request<{ ok: boolean }>(`/api/notifications/${id}/read`, {
      method: "PATCH",
    });
  },

  markAllNotificationsRead() {
    return request<{ ok: boolean }>("/api/notifications/read-all", {
      method: "POST",
    });
  },

  // Public enquiries
  submitEnquiry(payload: {
    fullName: string;
    email: string;
    mobile?: string;
    topic: string;
    message: string;
    consent: boolean;
  }) {
    return request<{ ok: boolean; enquiryId: string; message: string }>(
      "/api/enquiries",
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
  },
};
