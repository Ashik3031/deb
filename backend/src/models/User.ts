import mongoose, { Schema, type Document } from "mongoose";

export type UserRole = "customer" | "advisor" | "admin";

export interface CommunicationPreferences {
  emailUpdates: boolean;
  smsAlerts: boolean;
  whatsappAdvisory: boolean;
  monthlyInsights: boolean;
}

export interface UserRecord {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  passwordHash: string;
  role: UserRole;
  emirate: string;
  emailVerified: boolean;
  mobileVerified: boolean;
  communicationPreferences: CommunicationPreferences;
  resetTokenHash?: string | null;
  resetTokenExpiresAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserDocument extends Omit<UserRecord, "id" | "createdAt" | "updatedAt" | "resetTokenExpiresAt">, Document {
  resetTokenExpiresAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<UserDocument>(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    mobile: { type: String, required: true, trim: true, maxlength: 30 },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ["customer", "advisor", "admin"],
      default: "customer",
    },
    emirate: { type: String, default: "Dubai", trim: true },
    emailVerified: { type: Boolean, default: true },
    mobileVerified: { type: Boolean, default: false },
    communicationPreferences: {
      emailUpdates: { type: Boolean, default: true },
      smsAlerts: { type: Boolean, default: true },
      whatsappAdvisory: { type: Boolean, default: false },
      monthlyInsights: { type: Boolean, default: true },
    },
    resetTokenHash: { type: String, default: null },
    resetTokenExpiresAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const UserModel =
  mongoose.models.User || mongoose.model<UserDocument>("User", UserSchema);

export function toPublicUser(user: UserRecord) {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    mobile: user.mobile,
    role: user.role,
    emirate: user.emirate,
    emailVerified: user.emailVerified,
    mobileVerified: user.mobileVerified,
    communicationPreferences: user.communicationPreferences,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}
