import { randomBytes, scryptSync } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import mongoose from "mongoose";

function loadEnvFile(filename) {
  const fullPath = path.resolve(process.cwd(), filename);
  if (!existsSync(fullPath)) return;

  const lines = readFileSync(fullPath, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) continue;

    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

loadEnvFile(".env.local");
loadEnvFile(".env");

const resetPassword = process.argv.includes("--reset-password");
const mongoUri = process.env.MONGODB_URI?.trim();
const dbName = process.env.MONGODB_DB_NAME?.trim() || undefined;
const adminName = process.env.SEED_ADMIN_NAME?.trim() || "Site Administrator";
const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
const adminPassword = process.env.SEED_ADMIN_PASSWORD?.trim();

if (!mongoUri) {
  console.error("Error: MONGODB_URI is not set. Add it to .env.local first.");
  process.exit(1);
}

if (!adminEmail || !adminPassword) {
  console.error(
    "Error: SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set in .env.local."
  );
  process.exit(1);
}

if (
  adminPassword === "replace-with-a-strong-password" ||
  adminPassword.length < 10
) {
  console.error(
    "Error: Replace SEED_ADMIN_PASSWORD with a strong password (at least 10 characters)."
  );
  process.exit(1);
}

const AdminUserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    role: { type: String, default: "Administrator" },
    passwordHash: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const CareerRoleSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    code: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    employmentType: { type: String, required: true, trim: true },
    locationSchedule: { type: String, trim: true, default: "" },
    summary: { type: String, required: true, trim: true },
    categories: { type: [String], default: [] },
    keywords: { type: [String], default: [] },
    requirements: {
      technicalSkills: { type: [String], default: [] },
      softSkills: { type: [String], default: [] },
      relevantExperience: { type: String, default: "" },
      qualifications: { type: String, default: "" },
      otherRequirements: { type: [String], default: [] },
    },
    status: { type: String, enum: ["published", "draft", "closed"], default: "draft" },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const AdminUser =
  mongoose.models.AdminUser || mongoose.model("AdminUser", AdminUserSchema);
const CareerRole =
  mongoose.models.CareerRole || mongoose.model("CareerRole", CareerRoleSchema);

const INITIAL_ROLES = [
  {
    slug: "reactjs-developer",
    code: "MW-FE-02",
    title: "React.js Developer",
    department: "Engineering",
    location: "Chennai",
    employmentType: "Full-time",
    locationSchedule: "CHENNAI · FULL TIME",
    summary:
      "Build responsive single-page applications, reusable UI component architectures, and unit-tested React + Redux workflows.",
    categories: ["frontend"],
    keywords: ["react", "reactjs", "redux", "vuejs", "javascript", "spa", "frontend", "chennai"],
    requirements: {
      technicalSkills: [
        "React.js, Redux, and JavaScript for responsive single-page applications (SPAs)",
        "Reusable UI component architecture and frontend engineering",
        "Unit testing and clean Git/Bitbucket code review workflows",
        "Familiarity with Vue.js",
      ],
      softSkills: [
        "Direct collaboration with product stakeholders and engineering peers on architecture, code reviews, and sprint priorities",
        "Clear ownership and practical engineering habits in small teams",
      ],
      relevantExperience: "1–3 years in modern React frontend development",
      qualifications: "Bachelor's degree in Computer Science, IT, or equivalent practical experience",
      otherRequirements: ["Location & schedule: Chennai · Full-time"],
    },
    status: "published",
    sortOrder: 1,
  },
  {
    slug: "flutter-app-developer",
    code: "MW-MOB-03",
    title: "Flutter App Developer",
    department: "Mobile",
    location: "Chennai",
    employmentType: "Full-time",
    locationSchedule: "CHENNAI · FULL TIME",
    summary:
      "Craft high-performance cross-platform mobile applications with smooth 60fps animations and clean state management.",
    categories: ["mobile"],
    keywords: ["flutter", "dart", "mobile", "ios", "android", "chennai"],
    requirements: {
      technicalSkills: [
        "Flutter and Dart cross-platform mobile development for iOS and Android",
        "High-performance UI with smooth 60fps animations and clean state management",
        "Clean Git/Bitbucket workflows, unit testing, and practical code reviews",
      ],
      softSkills: [
        "Direct collaboration with product stakeholders and engineering peers on architecture, code reviews, and sprint priorities",
        "Clear ownership and practical engineering habits in small teams",
      ],
      relevantExperience: "1–3 years shipping Flutter apps for Android and iOS",
      qualifications: "Bachelor's degree in Computer Science, IT, or equivalent practical experience",
      otherRequirements: [
        "Location & schedule: Chennai · Full-time",
        "Remote collaboration readiness as listed in role scope",
      ],
    },
    status: "published",
    sortOrder: 2,
  },
  {
    slug: "nodejs-developer",
    code: "MW-API-04",
    title: "Node.js Developer",
    department: "Engineering",
    location: "Chennai",
    employmentType: "Full-time",
    locationSchedule: "CHENNAI · FULL TIME",
    summary:
      "Design and maintain Node.js microservices for SaaS platforms, clean data models, and high-throughput REST APIs.",
    categories: ["backend"],
    keywords: ["node", "nodejs", "microservices", "saas", "rest", "api", "backend", "chennai"],
    requirements: {
      technicalSkills: [
        "Node.js backend development and microservices architecture for SaaS platforms",
        "High-throughput REST API design and clean data modeling",
        "Clean Git/Bitbucket workflows, unit testing, and practical code reviews",
      ],
      softSkills: [
        "Direct collaboration with product stakeholders and engineering peers on architecture, code reviews, and sprint priorities",
        "Clear ownership and practical engineering habits in small teams",
      ],
      relevantExperience: "2–4 years building production APIs with Node.js and MongoDB/SQL",
      qualifications: "Bachelor's degree in Computer Science, IT, or equivalent practical experience",
      otherRequirements: ["Location & schedule: Chennai · Full-time"],
    },
    status: "published",
    sortOrder: 3,
  },
  {
    slug: "laravel-developer",
    code: "MW-PHP-01",
    title: "Laravel Developer",
    department: "Engineering",
    location: "Chennai",
    employmentType: "Full-time",
    locationSchedule: "CHENNAI · FULL TIME",
    summary:
      "Build and maintain reliable PHP/Laravel backend services, APIs, and web applications for client engagements.",
    categories: ["backend", "part-time"],
    keywords: ["laravel", "php", "mysql", "api", "git", "bitbucket", "chennai"],
    requirements: {
      technicalSkills: [
        "PHP and Laravel backend service and web application development",
        "MySQL relational schemas and third-party API integrations",
        "HTML, CSS, and clean Git/Bitbucket code review workflows",
      ],
      softSkills: [
        "Direct collaboration with product stakeholders and engineering peers on architecture, code reviews, and sprint priorities",
        "Clear ownership and practical engineering habits in small teams",
      ],
      relevantExperience: "1–3 years in PHP & Laravel development",
      qualifications: "Bachelor's degree in Computer Science, IT, or equivalent practical experience",
      otherRequirements: ["Location & schedule: Chennai · Full-time / Part-time eligible"],
    },
    status: "draft",
    sortOrder: 4,
  },
];

async function run() {
  await mongoose.connect(mongoUri, { dbName, serverSelectionTimeoutMS: 5000 });

  const existingAdmin = await AdminUser.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await AdminUser.create({
      name: adminName,
      email: adminEmail,
      role: "Administrator",
      passwordHash: hashPassword(adminPassword),
      isActive: true,
    });
    console.log(`Created admin user: ${adminEmail}`);
  } else if (resetPassword) {
    existingAdmin.name = adminName;
    existingAdmin.passwordHash = hashPassword(adminPassword);
    existingAdmin.isActive = true;
    await existingAdmin.save();
    console.log(`Updated password for admin user: ${adminEmail}`);
  } else {
    console.log(
      `Admin user already exists (${adminEmail}). Pass --reset-password to overwrite its password.`
    );
  }

  let createdRoles = 0;
  for (const role of INITIAL_ROLES) {
    const exists = await CareerRole.exists({ slug: role.slug });
    if (!exists) {
      await CareerRole.create(role);
      createdRoles += 1;
    }
  }

  console.log(
    `Career roles check complete: ${createdRoles} new role(s) inserted.`
  );
  await mongoose.disconnect();
}

run().catch(async (error) => {
  console.error("Seed script failed:", error);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
