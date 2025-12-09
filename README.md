## SME Loan Pre-Screen App

React + Vite + Tailwind client with Node/Express/Mongo backend for document pre-screening. Supports local uploads by default and Cloudinary when configured.

### Prerequisites
- Node 18+
- MongoDB running locally (or Atlas URI)

### Backend setup
```bash
cd server
npm install
cp .env.example .env    # fill Mongo + Cloudinary if needed
node scripts/seed.js    # seeds admin/applicant + requirement set
npm run dev             # starts on PORT (default 4000)
```

### Frontend setup
```bash
cd client
npm install
npm run dev             # runs Vite on 5173
```

### Seeded accounts
- Admin: `admin@bank.test` / `Admin123!`
- Applicant: `applicant@bank.test` / `Applicant123!`

### Verification checklist (manual)
- Server starts and connects to MongoDB.
- Seed script creates admin/applicant and working_capital requirement set.
- Client can login/register, create application, upload docs (local), and submit.
- Submit before uploads returns `missing`, after invalid file returns `invalid`.
- Staff can validate/reject documents and approve application.

### API quick reference
- `POST /api/v1/auth/login|register|refresh|logout`
- `GET /api/v1/requirements?loanType=&businessType=`
- `POST /api/v1/applications` create draft
- `GET /api/v1/applications/:id`
- `POST /api/v1/applications/:id/documents/:requirementKey` upload (local or metadata)
- `POST /api/v1/applications/:id/submit`
- `PUT /api/v1/documents/:id/validate` staff override

### Switching to Cloudinary
Set `STORAGE_MODE=cloudinary` and fill `CLOUDINARY_*` in `.env`. Frontend uses `VITE_STORAGE_MODE=cloudinary` to enable direct upload; ensure `VITE_API_URL` points to backend.

