import mongoose, { Schema } from "mongoose";

/**
 * Phase 2 & Administration-ready Mongoose schemas.
 * Prepared for future document vault, payment processing, invoicing,
 * and staff permission auditing without exposing unfinished mock endpoints.
 */

const DocumentRequirementSchema = new Schema(
  {
    caseId: { type: String, required: true, index: true },
    customerId: { type: String, required: true, index: true },
    documentType: { type: String, required: true },
    status: {
      type: String,
      enum: ["required", "uploaded", "in_review", "verified", "reupload_requested"],
      default: "required",
    },
    storageKey: { type: String, default: null },
    reviewerNotes: { type: String, default: null },
  },
  { timestamps: true }
);

const PaymentRecordSchema = new Schema(
  {
    caseId: { type: String, required: true, index: true },
    customerId: { type: String, required: true, index: true },
    currency: { type: String, default: "AED" },
    amountFils: { type: Number, required: true },
    status: {
      type: String,
      enum: ["draft", "pending", "paid", "failed", "refunded"],
      default: "draft",
    },
    providerReference: { type: String, default: null },
  },
  { timestamps: true }
);

const InvoiceSchema = new Schema(
  {
    invoiceNumber: { type: String, required: true, unique: true },
    paymentId: { type: String, required: true },
    customerId: { type: String, required: true, index: true },
    issuedAt: { type: Date, required: true },
    dueAt: { type: Date, required: true },
    totalFils: { type: Number, required: true },
    currency: { type: String, default: "AED" },
  },
  { timestamps: true }
);

const AuditLogSchema = new Schema(
  {
    actorId: { type: String, required: true, index: true },
    actorRole: { type: String, enum: ["customer", "advisor", "admin"], required: true },
    action: { type: String, required: true },
    resourceType: { type: String, required: true },
    resourceId: { type: String, required: true },
    metadata: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const DocumentRequirementModel =
  mongoose.models.DocumentRequirement ||
  mongoose.model("DocumentRequirement", DocumentRequirementSchema);

export const PaymentRecordModel =
  mongoose.models.PaymentRecord ||
  mongoose.model("PaymentRecord", PaymentRecordSchema);

export const InvoiceModel =
  mongoose.models.Invoice || mongoose.model("Invoice", InvoiceSchema);

export const AuditLogModel =
  mongoose.models.AuditLog || mongoose.model("AuditLog", AuditLogSchema);
