import { randomUUID } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

export class StorageConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StorageConfigError";
  }
}

export class FileValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FileValidationError";
  }
}

export interface StoredResumeMetadata {
  originalName: string;
  storedName: string;
  mimeType: string;
  sizeBytes: number;
  storageDriver: "local";
}

const MIME_BY_EXT: Record<string, string[]> = {
  pdf: ["application/pdf"],
  doc: ["application/msword", "application/x-msword"],
  docx: [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ],
};

const CANONICAL_MIME_BY_EXT: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

function getResumeMaxBytes(): number {
  const rawMb = Number(process.env.RESUME_MAX_SIZE_MB);
  const mb = Number.isFinite(rawMb) && rawMb > 0 ? rawMb : 5;
  return Math.floor(mb * 1024 * 1024);
}

function getAllowedExtensions(): Set<string> {
  const raw = process.env.RESUME_ALLOWED_EXTENSIONS?.trim() || "pdf,doc,docx";
  const parsed = raw
    .split(",")
    .map((item) => item.trim().toLowerCase().replace(/^\./, ""))
    .filter((item) => item in MIME_BY_EXT);
  return new Set(parsed.length > 0 ? parsed : ["pdf", "doc", "docx"]);
}

export function getResumeStorageDir(): string {
  const configured = process.env.RESUME_STORAGE_DIR?.trim() || "./storage/resumes";
  const resolved = path.resolve(process.cwd(), configured);
  const publicDir = path.resolve(process.cwd(), "public");

  if (
    resolved === publicDir ||
    resolved.startsWith(`${publicDir}${path.sep}`)
  ) {
    throw new StorageConfigError(
      "RESUME_STORAGE_DIR cannot point inside public/. Uploaded resumes must remain private."
    );
  }

  return resolved;
}

function hasValidMagicBytes(buffer: Buffer, ext: string): boolean {
  if (ext === "pdf") {
    return (
      buffer.length >= 5 &&
      buffer[0] === 0x25 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x44 &&
      buffer[3] === 0x46 &&
      buffer[4] === 0x2d
    );
  }

  if (ext === "doc") {
    return (
      buffer.length >= 4 &&
      buffer[0] === 0xd0 &&
      buffer[1] === 0xcf &&
      buffer[2] === 0x11 &&
      buffer[3] === 0xe0
    );
  }

  if (ext === "docx") {
    return (
      buffer.length >= 4 &&
      buffer[0] === 0x50 &&
      buffer[1] === 0x4b &&
      (buffer[2] === 0x03 || buffer[2] === 0x05 || buffer[2] === 0x07) &&
      (buffer[3] === 0x04 || buffer[3] === 0x06 || buffer[3] === 0x08)
    );
  }

  return false;
}

export function sanitizeDownloadFilename(filename: string): string {
  const base = path.basename(filename).replace(/[^\w.\- ]+/g, "_").trim();
  return base || "resume.pdf";
}

export async function validateAndSaveResume(
  file: File
): Promise<StoredResumeMetadata> {
  if (!file || typeof file.arrayBuffer !== "function") {
    throw new FileValidationError("Please upload your resume file.");
  }

  const originalName = path.basename(file.name || "resume").trim();
  const ext = path.extname(originalName).toLowerCase().replace(/^\./, "");
  const allowedExtensions = getAllowedExtensions();

  if (!ext || !allowedExtensions.has(ext)) {
    throw new FileValidationError(
      `Unsupported resume format. Allowed types: ${Array.from(allowedExtensions)
        .map((item) => item.toUpperCase())
        .join(", ")}.`
    );
  }

  const maxBytes = getResumeMaxBytes();
  if (file.size <= 0) {
    throw new FileValidationError("Uploaded resume file cannot be empty.");
  }
  if (file.size > maxBytes) {
    const maxMb = (maxBytes / (1024 * 1024)).toFixed(0);
    throw new FileValidationError(
      `Resume file must be ${maxMb} MB or smaller.`
    );
  }

  const mimeType = (file.type || "").toLowerCase().trim();
  const allowedMimes = MIME_BY_EXT[ext] ?? [];
  if (
    mimeType &&
    mimeType !== "application/octet-stream" &&
    !allowedMimes.includes(mimeType)
  ) {
    throw new FileValidationError(
      `Invalid MIME type for .${ext} file. Please upload a valid ${ext.toUpperCase()} document.`
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  if (buffer.length === 0 || buffer.length > maxBytes) {
    throw new FileValidationError("Resume file size exceeds the allowed limit.");
  }

  if (!hasValidMagicBytes(buffer, ext)) {
    throw new FileValidationError(
      `The uploaded file contents do not match a valid .${ext} document.`
    );
  }

  const storageDir = getResumeStorageDir();
  await mkdir(storageDir, { recursive: true });

  const storedName = `${randomUUID()}.${ext}`;
  const destination = path.join(storageDir, storedName);
  await writeFile(destination, buffer, { mode: 0o600 });

  return {
    originalName: originalName.slice(0, 255),
    storedName,
    mimeType: CANONICAL_MIME_BY_EXT[ext] || "application/octet-stream",
    sizeBytes: buffer.length,
    storageDriver: "local",
  };
}

function resolveSafeResumePath(storedName: string): string {
  const storageDir = getResumeStorageDir();
  const safeBase = path.basename(storedName);
  if (!safeBase || safeBase !== storedName) {
    throw new FileValidationError("Invalid stored resume path.");
  }
  const target = path.resolve(storageDir, safeBase);
  if (!target.startsWith(`${storageDir}${path.sep}`)) {
    throw new FileValidationError("Invalid stored resume path.");
  }
  return target;
}

export async function readResumeFile(storedName: string): Promise<Buffer> {
  const target = resolveSafeResumePath(storedName);
  return readFile(target);
}

export async function deleteResumeFile(storedName: string): Promise<void> {
  if (!storedName) return;
  try {
    const target = resolveSafeResumePath(storedName);
    await unlink(target);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    if (code !== "ENOENT") {
      console.error("Failed to remove stored resume file:", error);
    }
  }
}
