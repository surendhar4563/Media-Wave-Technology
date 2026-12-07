import { Schema, model, models, type Document, type Model } from "mongoose";

export interface AdminUserAttrs {
  name: string;
  email: string;
  role: string;
  passwordHash: string;
  isActive: boolean;
  lastLoginAt?: Date | null;
}

export interface AdminUserDocument extends AdminUserAttrs, Document {
  createdAt: Date;
  updatedAt: Date;
}

const AdminUserSchema = new Schema<AdminUserDocument>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    role: {
      type: String,
      trim: true,
      default: "Administrator",
      maxlength: 80,
    },
    passwordHash: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const AdminUser: Model<AdminUserDocument> =
  (models.AdminUser as Model<AdminUserDocument> | undefined) ||
  model<AdminUserDocument>("AdminUser", AdminUserSchema);
