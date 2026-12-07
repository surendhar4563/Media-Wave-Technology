# Media Wave Technologies Website

Built with Next.js App Router, TypeScript, Tailwind CSS, and MongoDB + Mongoose.

## Pages

- `/` — Home
- `/about` — About
- `/services` — Services (Web Design, Web Development, Software Solutions, Mobile App Development, E-Commerce, Digital Marketing)
- `/careers` — Careers (live active job openings from MongoDB)
- `/careers/[slug]` — Job details and online application form with private resume upload
- `/contact` — Contact (validated project inquiry form saved to MongoDB + Chennai & Trichy office details)
- `/admin/login` — Protected admin sign-in
- `/admin` — Admin dashboard, contact inquiries queue, career openings manager, and candidate applications + private resume download

## Backend Setup (MongoDB & Environment Variables)

### 1. Prerequisites

- Node.js 20+ and npm
- A running MongoDB instance (local `mongod` or MongoDB Atlas cluster)

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your real values:

```bash
cp .env.example .env.local
```

Key variables:

- `MONGODB_URI`: MongoDB connection string (e.g. `mongodb://127.0.0.1:27017/media_wave` or your Atlas URI)
- `MONGODB_DB_NAME`: Database name (defaults to `media_wave`)
- `SESSION_SECRET`: Random 32+ character secret used to sign admin session tokens (generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
- `RESUME_STORAGE_DIR`: Directory where uploaded candidate resumes are stored privately (default `./storage/resumes` — must **not** be placed inside `public/`)
- `RESUME_MAX_SIZE_MB`: Max allowed resume upload size in MB (default `5`)
- `RESUME_ALLOWED_EXTENSIONS`: Allowed extensions (default `pdf,doc,docx`)
- `SEED_ADMIN_NAME`, `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`: Initial administrator credentials used once by `npm run seed`

### 3. Install Dependencies & Seed the Database

```bash
npm install
npm run seed
```

`npm run seed` creates the initial admin account (with an `scrypt`-salted password hash) and inserts the starter career roles if their slugs do not already exist. To update an existing seeded admin password later, run `npm run seed -- --reset-password`.

### 4. Run the Application

```bash
npm run dev       # Start local development server on http://localhost:3000
npm run typecheck # TypeScript type check
npm run lint      # ESLint check
npm run build     # Production build
npm run start     # Serve production build
```

## API Endpoints Overview

### Public Endpoints

- `POST /api/inquiries` — Validates and saves contact & quote submissions (rate-limited).
- `GET /api/careers` — Returns active (`published`) career roles.
- `GET /api/careers/[slug]` — Returns details for a single published role.
- `POST /api/careers/applications` — Validates multipart form fields and PDF/DOC/DOCX resume uploads (file type, magic bytes, and size), stores the resume privately outside `public/`, and saves the application (rate-limited).

### Admin Authentication & Protected Endpoints

- `POST /api/admin/auth/login` — Authenticates an active admin user and sets an `HttpOnly`, `SameSite=Lax` session cookie.
- `POST /api/admin/auth/logout` — Revokes the server-side session and clears the session cookie.
- `GET /api/admin/auth/me` — Returns the currently signed-in admin profile.
- `GET /api/admin/dashboard` — Returns live inquiry, job opening, and application KPI counts + recent records.
- `GET /api/admin/inquiries`, `PATCH / DELETE /api/admin/inquiries/[id]` — View, update status, and delete inquiries.
- `GET / POST /api/admin/careers`, `PATCH / DELETE /api/admin/careers/[id]` — Manage job openings (`published`, `draft`, `closed`).
- `GET /api/admin/applications`, `PATCH / DELETE /api/admin/applications/[id]` — Manage job applications and clean up stored resumes on deletion.
- `GET /api/admin/applications/[id]/resume` — Authenticated binary download for candidate resumes with `Content-Disposition: attachment`.

## Replacing Static Site Copy & Images

Static marketing copy and imagery slots remain in `src/content/` and `public/images/`:

1. Place your image inside `public/images/` (e.g. `public/images/studio-hero.jpg`).
2. Update the matching `src` property in `src/content/*.ts` when needed.
