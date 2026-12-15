import mongoose, { Schema, type Document } from "mongoose";

export interface EnquiryRecord {
  id: string;
  fullName: string;
  email: string;
  mobile?: string;
  topic: string;
  message: string;
  consent: boolean;
  status: "new" | "reviewed" | "responded";
  createdAt: string;
}

export interface EnquiryDocument
  extends Omit<EnquiryRecord, "id" | "createdAt">,
    Document {
  createdAt: Date;
}

const EnquirySchema = new Schema<EnquiryDocument>(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true },
    mobile: { type: String, trim: true, maxlength: 30 },
    topic: { type: String, required: true, trim: true, maxlength: 100 },
    message: { type: String, required: true, trim: true, maxlength: 2500 },
    consent: { type: Boolean, required: true },
    status: {
      type: String,
      enum: ["new", "reviewed", "responded"],
      default: "new",
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const EnquiryModel =
  mongoose.models.Enquiry ||
  mongoose.model<EnquiryDocument>("Enquiry", EnquirySchema);
