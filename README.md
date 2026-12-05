# SehrliMaktab AI

A polished AI-powered presentation studio with a slide editor and editable PowerPoint export.

## What is included

- React + Vite frontend with responsive dashboard and presentation editor.
- Uzbek, English, and Russian generation settings.
- Multi-step AI generation using the OpenAI Responses API and structured output.
- Optional hosted web research and AI slide-image generation.
- Local project saving in the browser.
- Editable PPTX export and print-to-PDF workflow.
- Demo mode for previewing the editor without an API key.

## Run locally

Requirements: Node.js 20 or newer.

1. Download and extract the source package.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Add your OpenAI key to the backend-only `OPENAI_API_KEY` variable.
5. Run `npm run dev`.
6. Open the local Vite URL printed in the terminal.

Without a key, the app remains available in clearly labelled demo mode. Demo text is not live research or AI output.

## GitHub Pages

The repository workflow decodes the checked-in source bundle, installs dependencies, builds the Vite frontend, and deploys `dist/`.

For live AI features, deploy `server/index.js` separately to a Node-compatible host and set the GitHub Actions secret `VITE_API_BASE_URL` to the backend HTTPS origin. On the backend, set `OPENAI_API_KEY` and `FRONTEND_ORIGIN`.

**Never put `OPENAI_API_KEY` in frontend code or in a `VITE_*` variable.** GitHub Pages is static hosting and cannot run the private Express API.

## API

- `GET /api/health`
- `GET /api/status`
- `POST /api/generate`
- `POST /api/image`

## Known scope

Projects are stored locally in the current browser profile. This first release does not include cloud accounts or cross-device sync. The built-in in-memory API rate limiter is suitable only for a small single-instance deployment; use shared storage for a larger production service.

See `SECURITY.md` for secret-handling notes.
