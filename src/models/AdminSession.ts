import {
  Schema,
  model,
  models,
  type Document,
  type Model,
  type Types,
} from "mongoose";

export interface AdminSessionAttrs {
  tokenHash: string;
  adminUserId: Types.ObjectId;
  expiresAt: Date;
  userAgent: string;
  ipAddress: string;
}

export interface AdminSessionDocument extends AdminSessionAttrs, Document {
  createdAt: Date;
  updatedAt: Date;
}

const AdminSessionSchema = new Schema<AdminSessionDocument>(
  {
    tokenHash: { type: String, required: true, unique: true },
    adminUserId: {
      type: Schema.Types.ObjectId,
      ref: "AdminUser",
      required: true,
      index: true,
    },
    expiresAt: { type: Date, required: true },
    userAgent: { type: String, default: "" },
    ipAddress: { type: String, default: "" },
  },
  { timestamps: true }
);

AdminSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const AdminSession: Model<AdminSessionDocument> =
  (models.AdminSession as Model<AdminSessionDocument> | undefined) ||
  model<AdminSessionDocument>("AdminSession", AdminSessionSchema);
