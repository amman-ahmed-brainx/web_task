# BriefFlow

BriefFlow turns client Markdown briefs into structured, developer-ready work: either Jira-style epics and tickets (when the brief is clear) or a focused clarification checklist (when the AI needs more detail). It uses OpenAI **GPT-4.1 mini** in the browser via your API key.

## Setup

1. Install dependencies: `npm install`
2. Copy the environment template: `cp .env.example .env`
3. Open `.env` and set `VITE_OPENAI_API_KEY` to your OpenAI API key (no quotes needed for simple keys)
4. Start the dev server: `npm run dev`

## Usage

1. Upload a **`.md`** brief (max 500 KB in the UI) or drag it into the drop zone, then review the preview.
2. Click **Generate Tickets →** to send the brief to the model; wait on the loading screen until a response returns.
3. Read the **results** view: export JSON or Markdown, or use **Start Over** / **Upload Revised Brief** to reset and try again.

## File format

Only **Markdown (`.md`)** files are accepted for upload. Plain text or other formats must be saved with a `.md` extension or converted before uploading.

## Scripts

- `npm run dev` — Vite dev server with hot reload  
- `npm run build` — production build to `dist/`  
- `npm run preview` — preview the production build locally  

## Security note

The OpenAI key is read from `VITE_*` variables and is exposed to the browser. Use this app for local demos and trusted environments only; for production, call OpenAI from a backend.
