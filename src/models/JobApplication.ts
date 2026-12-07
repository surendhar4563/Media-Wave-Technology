import {
  Schema,
  model,
  models,
  type Document,
  type Model,
  type Types,
} from "mongoose";

export type JobApplicationStatus =
  | "New"
  | "Reviewing"
  | "Shortlisted"
  | "Rejected";

export interface ResumeMetadataDoc {
  originalName: string;
  storedName: string;
  mimeType: string;
  sizeBytes: number;
  storageDriver: string;
}

export interface JobApplicationAttrs {
  roleId?: Types.ObjectId | null;
  roleSlug: string;
  roleTitle: string;
  candidateName: string;
  email: string;
  phone: string;
  experience: string;
  portfolioUrl: string;
  coverNote: string;
  resume: ResumeMetadataDoc;
  status: JobApplicationStatus;
}

export interface JobApplicationDocument extends JobApplicationAttrs, Document {
  createdAt: Date;
  updatedAt: Date;
}

const ResumeMetadataSchema = new Schema<ResumeMetadataDoc>(
  {
    originalName: { type: String, required: true, trim: true, maxlength: 255 },
    storedName: { type: String, required: true, trim: true, maxlength: 255 },
    mimeType: { type: String, required: true, trim: true, maxlength: 120 },
    sizeBytes: { type: Number, required: true },
    storageDriver: { type: String, required: true, default: "local" },
  },
  { _id: false }
);

const JobApplicationSchema = new Schema<JobApplicationDocument>(
  {
    roleId: {
      type: Schema.Types.ObjectId,
      ref: "CareerRole",
      required: false,
      default: null,
    },
    roleSlug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 100,
      index: true,
    },
    roleTitle: { type: String, required: true, trim: true, maxlength: 140 },
    candidateName: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    experience: { type: String, trim: true, default: "", maxlength: 100 },
    portfolioUrl: { type: String, trim: true, default: "", maxlength: 500 },
    coverNote: { type: String, trim: true, default: "", maxlength: 4000 },
    resume: { type: ResumeMetadataSchema, required: true },
    status: {
      type: String,
      enum: ["New", "Reviewing", "Shortlisted", "Rejected"],
      default: "New",
      index: true,
    },
  },
  { timestamps: true }
);

JobApplicationSchema.index({ createdAt: -1 });
JobApplicationSchema.index({ roleId: 1 });
JobApplicationSchema.index({ status: 1, createdAt: -1 });

export const JobApplication: Model<JobApplicationDocument> =
  (models.JobApplication as Model<JobApplicationDocument> | undefined) ||
  model<JobApplicationDocument>("JobApplication", JobApplicationSchema);
