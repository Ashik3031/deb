import type {
  AdvisoryCase,
  CommunicationPreferences,
  DashboardOverview,
  NotificationItem,
  UserProfile,
} from "./types";
import { demoFallback } from "./demoFallback";

const TOKEN_STORAGE_KEY = "debzero_auth_token";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

function setStoredToken(token: string | null): void {
  if (typeof window === "undefined") return;
  try {
    if (token) window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    else window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // ignore
  }
}

function isBackendUnavailableError(err: unknown): boolean {
  if (err instanceof ApiError) {
    // Next.js rewrite returns 500/502/503/504 with non-JSON body when port 4000 is down
    return err.status >= 500;
  }
  return err instanceof TypeError;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getStoredToken();
  const res = await fetch(path, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(token && token !== "demo-local-session"
        ? { Authorization: `Bearer ${token}` }
        : {}),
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
  async register(payload: {
    fullName: string;
    email: string;
    mobile: string;
    emirate: string;
    password: string;
  }) {
    const res = await request<{ user: UserProfile; token: string }>(
      "/api/auth/register",
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
    demoFallback.logout();
    setStoredToken(res.token);
    return res;
  },

  async login(payload: { email: string; password: string }) {
    try {
      const res = await request<{ user: UserProfile; token: string }>(
        "/api/auth/login",
        {
          method: "POST",
          body: JSON.stringify(payload),
        }
      );
      demoFallback.logout();
      setStoredToken(res.token);
      return res;
    } catch (err) {
      // If the Express API isn't running locally, allow the demo account to work cleanly in the browser
      if (isBackendUnavailableError(err)) {
        const demoRes = demoFallback.login(payload.email, payload.password);
        if (demoRes) {
          setStoredToken(demoRes.token);
          return demoRes;
        }
      }
      throw err;
    }
  },

  async logout() {
    const wasDemo = demoFallback.isActive();
    demoFallback.logout();
    setStoredToken(null);
    if (wasDemo) return { ok: true };
    try {
      return await request<{ ok: boolean }>("/api/auth/logout", {
        method: "POST",
      });
    } catch {
      return { ok: true };
    }
  },

  async me() {
    if (demoFallback.isActive()) {
      const demo = demoFallback.me();
      if (demo) return demo;
    }
    try {
      return await request<{ user: UserProfile }>("/api/auth/me", {
        method: "GET",
      });
    } catch (err) {
      if (isBackendUnavailableError(err)) {
        const demo = demoFallback.me();
        if (demo) return demo;
      }
      throw err;
    }
  },

  async updateProfile(payload: {
    fullName?: string;
    mobile?: string;
    emirate?: string;
    communicationPreferences?: Partial<CommunicationPreferences>;
  }) {
    if (demoFallback.isActive()) {
      return demoFallback.updateProfile(payload);
    }
    return request<{ user: UserProfile }>("/api/auth/profile", {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  async changePassword(payload: { currentPassword: string; newPassword: string }) {
    if (demoFallback.isActive()) {
      return {
        ok: true,
        message: "Password updated for this local demo session.",
      };
    }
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
  async getOverview() {
    if (demoFallback.isActive()) return demoFallback.getOverview();
    return request<DashboardOverview>("/api/cases/overview", { method: "GET" });
  },

  async listCases() {
    if (demoFallback.isActive()) return demoFallback.listCases();
    return request<{ cases: AdvisoryCase[] }>("/api/cases", { method: "GET" });
  },

  async createCase(payload: {
    serviceSlug: string;
    emirate: string;
    commitmentBand: string;
    preferredContactMethod: "Email" | "Phone" | "Secure Portal";
    summary: string;
  }) {
    if (demoFallback.isActive()) return demoFallback.createCase(payload);
    return request<{ case: AdvisoryCase }>("/api/cases", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  async getCase(id: string) {
    if (demoFallback.isActive()) {
      const res = demoFallback.getCase(id);
      if (!res) throw new ApiError("Advisory case not found.", 404);
      return res;
    }
    return request<{ case: AdvisoryCase }>(`/api/cases/${id}`, { method: "GET" });
  },

  async addCaseMessage(id: string, body: string) {
    if (demoFallback.isActive()) {
      const res = demoFallback.addCaseMessage(id, body);
      if (!res) throw new ApiError("Advisory case not found.", 404);
      return res;
    }
    return request<{ case: AdvisoryCase }>(`/api/cases/${id}/messages`, {
      method: "POST",
      body: JSON.stringify({ body }),
    });
  },

  async toggleCaseAction(caseId: string, actionId: string, completed: boolean) {
    if (demoFallback.isActive()) {
      const res = demoFallback.toggleCaseAction(caseId, actionId, completed);
      if (!res) throw new ApiError("Case or action item not found.", 404);
      return res;
    }
    return request<{ case: AdvisoryCase }>(
      `/api/cases/${caseId}/actions/${actionId}`,
      {
        method: "PATCH",
        body: JSON.stringify({ completed }),
      }
    );
  },

  // Notifications
  async listNotifications() {
    if (demoFallback.isActive()) return demoFallback.listNotifications();
    return request<{ notifications: NotificationItem[] }>("/api/notifications", {
      method: "GET",
    });
  },

  async markNotificationRead(id: string) {
    if (demoFallback.isActive()) {
      demoFallback.markNotificationRead(id);
      return { ok: true };
    }
    return request<{ ok: boolean }>(`/api/notifications/${id}/read`, {
      method: "PATCH",
    });
  },

  async markAllNotificationsRead() {
    if (demoFallback.isActive()) {
      demoFallback.markAllNotificationsRead();
      return { ok: true };
    }
    return request<{ ok: boolean }>("/api/notifications/read-all", {
      method: "POST",
    });
  },

  // Public enquiries & lead capture (graceful local dev fallback if backend port 4000 is offline)
  async submitEnquiry(payload: {
    fullName: string;
    email: string;
    mobile?: string;
    topic: string;
    message: string;
    consent: boolean;
  }) {
    try {
      return await request<{ ok: boolean; enquiryId: string; message: string }>(
        "/api/enquiries",
        {
          method: "POST",
          body: JSON.stringify(payload),
        }
      );
    } catch (err) {
      if (isBackendUnavailableError(err)) {
        const localId = `DZ-LEAD-${Math.random().toString(16).slice(2, 8).toUpperCase()}`;
        if (typeof window !== "undefined") {
          try {
            const existing = JSON.parse(
              window.sessionStorage.getItem("debzero_local_leads") || "[]"
            );
            existing.unshift({
              id: localId,
              ...payload,
              createdAt: new Date().toISOString(),
            });
            window.sessionStorage.setItem(
              "debzero_local_leads",
              JSON.stringify(existing.slice(0, 20))
            );
          } catch {
            // ignore
          }
        }
        return {
          ok: true,
          enquiryId: localId,
          message:
            "Thank you. Your confidential assessment request has been received by the DebZero UAE advisory team.",
        };
      }
      throw err;
    }
  },
};
