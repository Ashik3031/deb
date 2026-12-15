import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { isMongoConnected } from "../config/db.js";
import {
  UserModel,
  type UserRecord,
  type CommunicationPreferences,
} from "../models/User.js";
import {
  AdvisoryCaseModel,
  type AdvisoryCaseRecord,
  type CaseMessage,
} from "../models/AdvisoryCase.js";
import { EnquiryModel, type EnquiryRecord } from "../models/Enquiry.js";
import {
  NotificationModel,
  type NotificationRecord,
} from "../models/Notification.js";

interface LocalStoreData {
  users: UserRecord[];
  cases: AdvisoryCaseRecord[];
  enquiries: EnquiryRecord[];
  notifications: NotificationRecord[];
}

const DATA_DIR = path.resolve(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "debzero-dev.json");

function readLocalStore(): LocalStoreData {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return { users: [], cases: [], enquiries: [], notifications: [] };
    }
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalStoreData>;
    return {
      users: parsed.users ?? [],
      cases: parsed.cases ?? [],
      enquiries: parsed.enquiries ?? [],
      notifications: parsed.notifications ?? [],
    };
  } catch {
    return { users: [], cases: [], enquiries: [], notifications: [] };
  }
}

function writeLocalStore(data: LocalStoreData): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
}

function normalizeUserDoc(doc: any): UserRecord {
  return {
    id: String(doc._id),
    fullName: doc.fullName,
    email: doc.email,
    mobile: doc.mobile,
    passwordHash: doc.passwordHash,
    role: doc.role,
    emirate: doc.emirate,
    emailVerified: Boolean(doc.emailVerified),
    mobileVerified: Boolean(doc.mobileVerified),
    communicationPreferences: {
      emailUpdates: Boolean(doc.communicationPreferences?.emailUpdates ?? true),
      smsAlerts: Boolean(doc.communicationPreferences?.smsAlerts ?? true),
      whatsappAdvisory: Boolean(doc.communicationPreferences?.whatsappAdvisory ?? false),
      monthlyInsights: Boolean(doc.communicationPreferences?.monthlyInsights ?? true),
    },
    resetTokenHash: doc.resetTokenHash ?? null,
    resetTokenExpiresAt: doc.resetTokenExpiresAt
      ? new Date(doc.resetTokenExpiresAt).toISOString()
      : null,
    createdAt: new Date(doc.createdAt).toISOString(),
    updatedAt: new Date(doc.updatedAt).toISOString(),
  };
}

function normalizeCaseDoc(doc: any): AdvisoryCaseRecord {
  return {
    id: String(doc._id),
    caseReference: doc.caseReference,
    customerId: doc.customerId,
    serviceSlug: doc.serviceSlug,
    serviceTitle: doc.serviceTitle,
    emirate: doc.emirate,
    commitmentBand: doc.commitmentBand,
    preferredContactMethod: doc.preferredContactMethod,
    summary: doc.summary,
    status: doc.status,
    currentStageIndex: doc.currentStageIndex,
    stages: (doc.stages ?? []).map((s: any) => ({
      key: s.key,
      label: s.label,
      description: s.description,
      state: s.state,
      updatedAt: s.updatedAt,
    })),
    messages: (doc.messages ?? []).map((m: any) => ({
      id: m.id,
      senderRole: m.senderRole,
      senderName: m.senderName,
      body: m.body,
      createdAt: m.createdAt,
    })),
    pendingActions: (doc.pendingActions ?? []).map((a: any) => ({
      id: a.id,
      title: a.title,
      description: a.description,
      completed: Boolean(a.completed),
      dueLabel: a.dueLabel,
    })),
    history: (doc.history ?? []).map((h: any) => ({
      id: h.id,
      title: h.title,
      detail: h.detail,
      createdAt: h.createdAt,
    })),
    assignedAdvisorId: doc.assignedAdvisorId ?? null,
    createdAt: new Date(doc.createdAt).toISOString(),
    updatedAt: new Date(doc.updatedAt).toISOString(),
  };
}

function normalizeNotificationDoc(doc: any): NotificationRecord {
  return {
    id: String(doc._id),
    userId: doc.userId,
    title: doc.title,
    body: doc.body,
    category: doc.category,
    caseId: doc.caseId ?? null,
    read: Boolean(doc.read),
    createdAt: new Date(doc.createdAt).toISOString(),
  };
}

export const repository = {
  // ---------------- USERS ----------------
  async findUserByEmail(email: string): Promise<UserRecord | null> {
    const normalized = email.trim().toLowerCase();
    if (isMongoConnected()) {
      const doc = await UserModel.findOne({ email: normalized }).lean();
      return doc ? normalizeUserDoc(doc) : null;
    }
    const store = readLocalStore();
    return store.users.find((u) => u.email === normalized) ?? null;
  },

  async findUserById(id: string): Promise<UserRecord | null> {
    if (isMongoConnected()) {
      const doc = await UserModel.findById(id).lean();
      return doc ? normalizeUserDoc(doc) : null;
    }
    const store = readLocalStore();
    return store.users.find((u) => u.id === id) ?? null;
  },

  async createUser(input: {
    fullName: string;
    email: string;
    mobile: string;
    passwordHash: string;
    emirate: string;
  }): Promise<UserRecord> {
    const email = input.email.trim().toLowerCase();
    if (isMongoConnected()) {
      const created = await UserModel.create({
        fullName: input.fullName.trim(),
        email,
        mobile: input.mobile.trim(),
        passwordHash: input.passwordHash,
        emirate: input.emirate.trim() || "Dubai",
        role: "customer",
        emailVerified: true,
        mobileVerified: false,
      });
      return normalizeUserDoc(created.toObject());
    }
    const now = new Date().toISOString();
    const store = readLocalStore();
    const record: UserRecord = {
      id: crypto.randomUUID(),
      fullName: input.fullName.trim(),
      email,
      mobile: input.mobile.trim(),
      passwordHash: input.passwordHash,
      role: "customer",
      emirate: input.emirate.trim() || "Dubai",
      emailVerified: true,
      mobileVerified: false,
      communicationPreferences: {
        emailUpdates: true,
        smsAlerts: true,
        whatsappAdvisory: false,
        monthlyInsights: true,
      },
      resetTokenHash: null,
      resetTokenExpiresAt: null,
      createdAt: now,
      updatedAt: now,
    };
    store.users.push(record);
    writeLocalStore(store);
    return record;
  },

  async updateUserProfile(
    userId: string,
    patch: {
      fullName?: string;
      mobile?: string;
      emirate?: string;
      communicationPreferences?: Partial<CommunicationPreferences>;
    }
  ): Promise<UserRecord | null> {
    if (isMongoConnected()) {
      const existing = await UserModel.findById(userId);
      if (!existing) return null;
      if (patch.fullName !== undefined) existing.fullName = patch.fullName.trim();
      if (patch.mobile !== undefined) existing.mobile = patch.mobile.trim();
      if (patch.emirate !== undefined) existing.emirate = patch.emirate.trim();
      if (patch.communicationPreferences) {
        existing.communicationPreferences = {
          ...existing.communicationPreferences,
          ...patch.communicationPreferences,
        };
      }
      await existing.save();
      return normalizeUserDoc(existing.toObject());
    }
    const store = readLocalStore();
    const user = store.users.find((u) => u.id === userId);
    if (!user) return null;
    if (patch.fullName !== undefined) user.fullName = patch.fullName.trim();
    if (patch.mobile !== undefined) user.mobile = patch.mobile.trim();
    if (patch.emirate !== undefined) user.emirate = patch.emirate.trim();
    if (patch.communicationPreferences) {
      user.communicationPreferences = {
        ...user.communicationPreferences,
        ...patch.communicationPreferences,
      };
    }
    user.updatedAt = new Date().toISOString();
    writeLocalStore(store);
    return user;
  },

  async updateUserPassword(userId: string, passwordHash: string): Promise<boolean> {
    if (isMongoConnected()) {
      const res = await UserModel.findByIdAndUpdate(userId, {
        passwordHash,
        resetTokenHash: null,
        resetTokenExpiresAt: null,
      });
      return Boolean(res);
    }
    const store = readLocalStore();
    const user = store.users.find((u) => u.id === userId);
    if (!user) return false;
    user.passwordHash = passwordHash;
    user.resetTokenHash = null;
    user.resetTokenExpiresAt = null;
    user.updatedAt = new Date().toISOString();
    writeLocalStore(store);
    return true;
  },

  async setResetToken(
    userId: string,
    tokenHash: string,
    expiresAt: Date
  ): Promise<void> {
    if (isMongoConnected()) {
      await UserModel.findByIdAndUpdate(userId, {
        resetTokenHash: tokenHash,
        resetTokenExpiresAt: expiresAt,
      });
      return;
    }
    const store = readLocalStore();
    const user = store.users.find((u) => u.id === userId);
    if (user) {
      user.resetTokenHash = tokenHash;
      user.resetTokenExpiresAt = expiresAt.toISOString();
      user.updatedAt = new Date().toISOString();
      writeLocalStore(store);
    }
  },

  async findUserByResetTokenHash(tokenHash: string): Promise<UserRecord | null> {
    const now = Date.now();
    if (isMongoConnected()) {
      const doc = await UserModel.findOne({
        resetTokenHash: tokenHash,
        resetTokenExpiresAt: { $gt: new Date(now) },
      }).lean();
      return doc ? normalizeUserDoc(doc) : null;
    }
    const store = readLocalStore();
    return (
      store.users.find(
        (u) =>
          u.resetTokenHash === tokenHash &&
          u.resetTokenExpiresAt &&
          new Date(u.resetTokenExpiresAt).getTime() > now
      ) ?? null
    );
  },

  // ---------------- CASES ----------------
  async listCasesByCustomer(customerId: string): Promise<AdvisoryCaseRecord[]> {
    if (isMongoConnected()) {
      const docs = await AdvisoryCaseModel.find({ customerId })
        .sort({ updatedAt: -1 })
        .lean();
      return docs.map(normalizeCaseDoc);
    }
    const store = readLocalStore();
    return store.cases
      .filter((c) => c.customerId === customerId)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  },

  async findCaseByIdForCustomer(
    caseId: string,
    customerId: string
  ): Promise<AdvisoryCaseRecord | null> {
    if (isMongoConnected()) {
      const doc = await AdvisoryCaseModel.findOne({
        _id: caseId,
        customerId,
      }).lean();
      return doc ? normalizeCaseDoc(doc) : null;
    }
    const store = readLocalStore();
    return (
      store.cases.find((c) => c.id === caseId && c.customerId === customerId) ??
      null
    );
  },

  async createCase(
    input: Omit<AdvisoryCaseRecord, "id" | "createdAt" | "updatedAt">
  ): Promise<AdvisoryCaseRecord> {
    if (isMongoConnected()) {
      const created = await AdvisoryCaseModel.create(input);
      return normalizeCaseDoc(created.toObject());
    }
    const now = new Date().toISOString();
    const store = readLocalStore();
    const record: AdvisoryCaseRecord = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    store.cases.unshift(record);
    writeLocalStore(store);
    return record;
  },

  async addCaseMessage(
    caseId: string,
    customerId: string,
    message: CaseMessage
  ): Promise<AdvisoryCaseRecord | null> {
    const historyEvent = {
      id: crypto.randomUUID(),
      title: "Customer update added",
      detail: "You sent a secure message regarding this advisory request.",
      createdAt: message.createdAt,
    };

    if (isMongoConnected()) {
      const doc = await AdvisoryCaseModel.findOneAndUpdate(
        { _id: caseId, customerId },
        {
          $push: { messages: message, history: historyEvent },
        },
        { new: true }
      ).lean();
      return doc ? normalizeCaseDoc(doc) : null;
    }
    const store = readLocalStore();
    const found = store.cases.find(
      (c) => c.id === caseId && c.customerId === customerId
    );
    if (!found) return null;
    found.messages.push(message);
    found.history.unshift(historyEvent);
    found.updatedAt = new Date().toISOString();
    writeLocalStore(store);
    return found;
  },

  async toggleCaseAction(
    caseId: string,
    customerId: string,
    actionId: string,
    completed: boolean
  ): Promise<AdvisoryCaseRecord | null> {
    if (isMongoConnected()) {
      const doc = await AdvisoryCaseModel.findOne({ _id: caseId, customerId });
      if (!doc) return null;
      const action = doc.pendingActions.find((a: any) => a.id === actionId);
      if (!action) return null;
      action.completed = completed;
      doc.history.unshift({
        id: crypto.randomUUID(),
        title: completed ? "Checklist item completed" : "Checklist item reopened",
        detail: action.title,
        createdAt: new Date().toISOString(),
      });
      await doc.save();
      return normalizeCaseDoc(doc.toObject());
    }
    const store = readLocalStore();
    const found = store.cases.find(
      (c) => c.id === caseId && c.customerId === customerId
    );
    if (!found) return null;
    const action = found.pendingActions.find((a) => a.id === actionId);
    if (!action) return null;
    action.completed = completed;
    found.history.unshift({
      id: crypto.randomUUID(),
      title: completed ? "Checklist item completed" : "Checklist item reopened",
      detail: action.title,
      createdAt: new Date().toISOString(),
    });
    found.updatedAt = new Date().toISOString();
    writeLocalStore(store);
    return found;
  },

  // ---------------- NOTIFICATIONS ----------------
  async listNotifications(userId: string): Promise<NotificationRecord[]> {
    if (isMongoConnected()) {
      const docs = await NotificationModel.find({ userId })
        .sort({ createdAt: -1 })
        .limit(50)
        .lean();
      return docs.map(normalizeNotificationDoc);
    }
    const store = readLocalStore();
    return store.notifications
      .filter((n) => n.userId === userId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 50);
  },

  async createNotification(
    input: Omit<NotificationRecord, "id" | "createdAt">
  ): Promise<NotificationRecord> {
    if (isMongoConnected()) {
      const created = await NotificationModel.create(input);
      return normalizeNotificationDoc(created.toObject());
    }
    const store = readLocalStore();
    const record: NotificationRecord = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    store.notifications.unshift(record);
    writeLocalStore(store);
    return record;
  },

  async markNotificationRead(
    notificationId: string,
    userId: string
  ): Promise<boolean> {
    if (isMongoConnected()) {
      const res = await NotificationModel.findOneAndUpdate(
        { _id: notificationId, userId },
        { read: true }
      );
      return Boolean(res);
    }
    const store = readLocalStore();
    const found = store.notifications.find(
      (n) => n.id === notificationId && n.userId === userId
    );
    if (!found) return false;
    found.read = true;
    writeLocalStore(store);
    return true;
  },

  async markAllNotificationsRead(userId: string): Promise<void> {
    if (isMongoConnected()) {
      await NotificationModel.updateMany({ userId, read: false }, { read: true });
      return;
    }
    const store = readLocalStore();
    for (const n of store.notifications) {
      if (n.userId === userId) n.read = true;
    }
    writeLocalStore(store);
  },

  // ---------------- ENQUIRIES ----------------
  async createEnquiry(
    input: Omit<EnquiryRecord, "id" | "status" | "createdAt">
  ): Promise<EnquiryRecord> {
    if (isMongoConnected()) {
      const created = await EnquiryModel.create({ ...input, status: "new" });
      return {
        id: String(created._id),
        fullName: created.fullName,
        email: created.email,
        mobile: created.mobile,
        topic: created.topic,
        message: created.message,
        consent: created.consent,
        status: created.status,
        createdAt: new Date(created.createdAt).toISOString(),
      };
    }
    const store = readLocalStore();
    const record: EnquiryRecord = {
      ...input,
      id: crypto.randomUUID(),
      status: "new",
      createdAt: new Date().toISOString(),
    };
    store.enquiries.unshift(record);
    writeLocalStore(store);
    return record;
  },
};
