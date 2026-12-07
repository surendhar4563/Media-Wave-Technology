import { Schema, model, models, type Document, type Model } from "mongoose";

export type CareerRoleStatus = "published" | "draft" | "closed";
export type CareerRoleCategory = "backend" | "frontend" | "mobile" | "part-time";

export interface CareerRoleRequirementsDoc {
  technicalSkills: string[];
  softSkills: string[];
  relevantExperience: string;
  qualifications: string;
  otherRequirements: string[];
}

export interface CareerRoleAttrs {
  slug: string;
  code: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  locationSchedule: string;
  summary: string;
  categories: CareerRoleCategory[];
  keywords: string[];
  requirements: CareerRoleRequirementsDoc;
  status: CareerRoleStatus;
  sortOrder: number;
}

export interface CareerRoleDocument extends CareerRoleAttrs, Document {
  createdAt: Date;
  updatedAt: Date;
}

const CareerRoleRequirementsSchema = new Schema<CareerRoleRequirementsDoc>(
  {
    technicalSkills: { type: [String], default: [] },
    softSkills: { type: [String], default: [] },
    relevantExperience: { type: String, trim: true, default: "" },
    qualifications: { type: String, trim: true, default: "" },
    otherRequirements: { type: [String], default: [] },
  },
  { _id: false }
);

const CareerRoleSchema = new Schema<CareerRoleDocument>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 100,
    },
    code: { type: String, required: true, trim: true, maxlength: 30 },
    title: { type: String, required: true, trim: true, maxlength: 140 },
    department: {
      type: String,
      required: true,
      trim: true,
      default: "Engineering",
      maxlength: 80,
    },
    location: {
      type: String,
      required: true,
      trim: true,
      default: "Chennai",
      maxlength: 100,
    },
    employmentType: {
      type: String,
      required: true,
      trim: true,
      default: "Full-time",
      maxlength: 60,
    },
    locationSchedule: {
      type: String,
      trim: true,
      default: "",
      maxlength: 120,
    },
    summary: { type: String, required: true, trim: true, maxlength: 1500 },
    categories: {
      type: [String],
      enum: ["backend", "frontend", "mobile", "part-time"],
      default: [],
    },
    keywords: { type: [String], default: [] },
    requirements: {
      type: CareerRoleRequirementsSchema,
      default: () => ({
        technicalSkills: [],
        softSkills: [],
        relevantExperience: "",
        qualifications: "",
        otherRequirements: [],
      }),
    },
    status: {
      type: String,
      enum: ["published", "draft", "closed"],
      default: "draft",
      index: true,
    },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

CareerRoleSchema.index({ status: 1, sortOrder: 1, createdAt: -1 });

export const CareerRole: Model<CareerRoleDocument> =
  (models.CareerRole as Model<CareerRoleDocument> | undefined) ||
  model<CareerRoleDocument>("CareerRole", CareerRoleSchema);
