import { Schema, model, models, type Document, type Model } from "mongoose";

export type InquiryStatusType = "New" | "In Progress" | "Replied";

export interface InquiryAttrs {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  serviceLabel: string;
  budget: string;
  subject: string;
  message: string;
  status: InquiryStatusType;
  notes: string;
}

export interface InquiryDocument extends InquiryAttrs, Document {
  createdAt: Date;
  updatedAt: Date;
}

const InquirySchema = new Schema<InquiryDocument>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    phone: { type: String, trim: true, default: "", maxlength: 30 },
    company: { type: String, trim: true, default: "", maxlength: 120 },
    service: { type: String, required: true, trim: true, maxlength: 80 },
    serviceLabel: { type: String, required: true, trim: true, maxlength: 120 },
    budget: { type: String, trim: true, default: "", maxlength: 80 },
    subject: { type: String, trim: true, default: "", maxlength: 160 },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    status: {
      type: String,
      enum: ["New", "In Progress", "Replied"],
      default: "New",
      index: true,
    },
    notes: { type: String, trim: true, default: "", maxlength: 2000 },
  },
  { timestamps: true }
);

InquirySchema.index({ createdAt: -1 });
InquirySchema.index({ status: 1, createdAt: -1 });

export const Inquiry: Model<InquiryDocument> =
  (models.Inquiry as Model<InquiryDocument> | undefined) ||
  model<InquiryDocument>("Inquiry", InquirySchema);
