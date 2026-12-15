import mongoose, { Schema, type Document } from "mongoose";

export interface NotificationRecord {
  id: string;
  userId: string;
  title: string;
  body: string;
  category: "case" | "account" | "advisory";
  caseId?: string | null;
  read: boolean;
  createdAt: string;
}

export interface NotificationDocument
  extends Omit<NotificationRecord, "id" | "createdAt">,
    Document {
  createdAt: Date;
}

const NotificationSchema = new Schema<NotificationDocument>(
  {
    userId: { type: String, required: true, index: true },
    title: { type: String, required: true, maxlength: 140 },
    body: { type: String, required: true, maxlength: 500 },
    category: {
      type: String,
      enum: ["case", "account", "advisory"],
      default: "case",
    },
    caseId: { type: String, default: null },
    read: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const NotificationModel =
  mongoose.models.Notification ||
  mongoose.model<NotificationDocument>("Notification", NotificationSchema);
