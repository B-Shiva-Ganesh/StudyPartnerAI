# Study Partner AI

Study Partner AI is a React/Vite study workspace backed by an Express API, Gemini, and a local SQLite database. Gemini credentials remain server-side in `.env`.

## Requirements

- Node.js 22.13 or later (Node 24 recommended; this app uses Node's built-in SQLite module).
- A Gemini API key for AI analysis, tutoring, and resource generation.

## Local setup

```powershell
if (!(Test-Path .env)) { Copy-Item .env.example .env }
# Keep the existing GEMINI_API_KEY in .env; do not replace this file if it already exists.
npm ci
npm run dev
```

Open `http://localhost:5173`. The development command runs Express with Vite middleware at the familiar Vite port, so the frontend and API always start together. For a separate Vite process instead, use two terminals with `npm run server` and `npm run client`; the standalone API listens on port 3000 and Vite proxies to it. `GEMINI_MODEL` defaults to the verified `gemini-helium`; set it in `.env` to choose another model supported by your project. Set `PORT`, `DATA_DIR`, and `CORS_ORIGIN` in `.env` to customize the server port, database/upload location, and allowed browser origins. `MAX_UPLOAD_MB` defaults to 30. Original uploads and persistent application data are stored in `DATA_DIR/studypartner.sqlite` (SQLite WAL mode).

## Verification

```powershell
npm run lint
npm test
npm run build
```

Run production mode after building the frontend:

```powershell
npm run build
npm start
```

The Express server serves `dist/` and provides `/api/health`. For a separate Vite frontend, set `VITE_API_BASE_URL` at build time and include its exact origin in `CORS_ORIGIN`.

## Docker

Set `GEMINI_API_KEY` in the environment (or provide an ignored `.env` file), then run:

```sh
docker compose up --build -d
```

SQLite data is stored in the named `studypartner-data` volume. Back it up by stopping the service and copying the mounted database directory; include `studypartner.sqlite`, `studypartner.sqlite-wal`, and `studypartner.sqlite-shm` if present. Restore the directory while the service is stopped. Keep the Gemini key in the deployment secret manager, not in an image or source control.

## Current data model and limitations

SQLite stores documents and their original bytes, parsed text and analysis, generated toolkit resources, quiz results, and the latest chat session. The application currently has no sign-in or user ownership model, so deploy it only for a trusted single-user environment until authentication and per-user authorization are added. LocalStorage documents from an earlier browser-only version are not automatically copied to the server database; export/copy important material before switching installations. Toolkit results support validated JSON editing/export; deck management and specialized PPTX export are not yet available. PDF OCR and visual diagram understanding require an OCR/vision processing stage and are not currently implemented. PPTX speaker notes, embedded document images, and fully structured PDF tables are not currently preserved.

## API overview

- `GET /api/health`
- `POST /api/study/parse`
- `POST /api/study/analyze-material`
- `POST /api/study/chat`
- `POST /api/study/generate-tool`
- `GET/DELETE /api/study/documents[/:id]`
- `GET/POST/DELETE /api/study/resources[/:id]`

Do not expose this API to untrusted users until authentication, per-user access controls, and request-level resource quotas are in place.
