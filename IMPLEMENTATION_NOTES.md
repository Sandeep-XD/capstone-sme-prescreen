### Implemented
- Backend Express/Mongoose models for users, SME, requirements, applications, documents, audits.
- Auth with JWT access/refresh, bcrypt hashing, guards.
- Requirement resolution, application creation, document upload (local or Cloudinary metadata), validation (type/size/pages), submit check returning missing/invalid arrays.
- Staff override endpoint for document validation.
- Seed script with admin/applicant + working_capital requirement set.
- Frontend React (Vite + Tailwind) with auth, application wizard, checklist UI, upload component, staff queue/review.

### Stubs / TODO
- OCR (PAN/GST) left as stub in `document.service.js`.
- No persistence of staff final decisions beyond document validation.
- Minimal error toasts; extend `uiStore` for richer UX.

### Storage mode toggle
- Backend: set `STORAGE_MODE=cloudinary` (default local). Local files served under `/uploads`.
- Frontend: set `VITE_STORAGE_MODE=cloudinary` and `VITE_API_URL` in `client/.env`.

