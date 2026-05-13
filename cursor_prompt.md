# React Vite project setup
_Exported on 13/05/2026 at 16:28:55 GMT+5 from Cursor (2.6.20)_

---

**User**

Create a new React + Vite project in this directory Use the following setup:

TECH STACK:
- React 18 + Vite
- Tailwind CSS v3
- OpenAI npm package (for GPT-4.1 mini)
- No router, no database, no auth

PROJECT STRUCTURE to create:
src/
  components/
    FileUpload.jsx
    BriefPreview.jsx
    TicketBoard.jsx
    TicketCard.jsx
    EpicSection.jsx
    ClarificationPanel.jsx
    LoadingState.jsx
    ExportBar.jsx
  services/
    openai.js
  utils/
    fileValidator.js
    ticketParser.js
    exportUtils.js
  hooks/
    useFileUpload.js
    useTicketGeneration.js
  constants/
    systemPrompt.js
  App.jsx
  main.jsx

ENVIRONMENT:
- Create a .env file with: VITE_OPENAI_API_KEY=your_key_here
- Create .env.example with the same key but empty value
- Add .env to .gitignore

TAILWIND:
- Configure tailwind.config.js with content paths
- Use a clean, professional color palette:
  - Primary: Indigo (#4F46E5)
  - Background: #F8FAFC (slate-50)
  - Cards: white with subtle shadows
  - Success: emerald, Warning: amber, Error: red

In App.jsx set up a simple layout:
- A top navbar with app name "BriefFlow" and a subtle tagline "Client Briefs → Dev Tickets"
- Main content area with max-w-6xl mx-auto padding
- The app has 3 VIEW STATES managed with useState:
  1. "upload" — show FileUpload component
  2. "processing" — show LoadingState component  
  3. "results" — show TicketBoard component

Pass state and handlers down as props. Keep App.jsx as the single source of truth for: uploadedFile, briefContent, generatedTickets, clarificationQuestions, currentView, error.

---

**Cursor**

Exploring the workspace and scaffolding the React + Vite project with Tailwind and the requested structure.



Scaffolding succeeded (React 19 from the template). Pinning React 18, installing Tailwind v3 and OpenAI, and creating the full project structure.



Replacing the merged template with the BriefFlow structure: writing configuration, source files, and environment files.



Here is what is in place for **BriefFlow** in `/Users/brainxiosdev/Documents/web/web_task`.

### Stack and tooling
- **React 18** (`react` / `react-dom` ^18.3.1) with **Vite 8**
- **Tailwind CSS v3** (`tailwind.config.js` + `postcss.config.js`, `src/index.css` with `@tailwind` layers)
- **`openai`** calling **`gpt-4.1-mini`** with JSON output (`src/services/openai.js`), using `dangerouslyAllowBrowser: true` because the key is used from the browser (fine for local demos; not for production secrets)

### Layout and state (`src/App.jsx`)
- Top bar: **BriefFlow** + tagline **Client Briefs → Dev Tickets**
- Main: `max-w-6xl mx-auto` with horizontal padding
- **`useState`** in `App` only for: `uploadedFile`, `briefContent`, `generatedTickets`, `clarificationQuestions`, `currentView` (`upload` | `processing` | `results`), `error`
- **`useFileUpload`** / **`useTicketGeneration`** only return handlers; they do not own that state
- **Upload**: `FileUpload` + `BriefPreview` when there is content  
- **Processing**: `LoadingState`  
- **Results**: `TicketBoard` (includes `ExportBar`, `ClarificationPanel`, `EpicSection` / `TicketCard`)

### Files added (matches your tree)
- `src/components/` — all eight components  
- `src/services/openai.js`  
- `src/utils/` — `fileValidator.js`, `ticketParser.js`, `exportUtils.js`  
- `src/hooks/` — `useFileUpload.js`, `useTicketGeneration.js`  
- `src/constants/systemPrompt.js`  
- `src/App.jsx`, `src/main.jsx` (unchanged entry aside from your new `App`)

### Env and git
- **`.env`**: `VITE_OPENAI_API_KEY=your_key_here` (replace with a real key; the app treats `your_key_here` as invalid)
- **`.env.example`**: `VITE_OPENAI_API_KEY=`  
- **`.gitignore`**: includes **`.env`**

### Tailwind theme
- **Primary** `#4F46E5` (`primary`, `primary-hover`, `primary-foreground`)
- **Background** `slate-50` / `#F8FAFC` via `body` and layout
- **Cards**: white + `shadow-card` / `shadow-card-md`
- **Success / warning / error**: emerald / amber / red accents in UI

`npm run build` and `npm run lint` both succeed.

Run locally: `npm run dev`, set a real key in `.env`, upload a `.txt` or `.md` brief, then **Generate tickets**.

---

**User**

Build the FileUpload and BriefPreview components with these exact requirements:

FILE: src/components/FileUpload.jsx
- A centered drag-and-drop upload zone (dashed border, rounded-xl)
- Also has a clickable "Browse files" button
- Only accepts .md files — show an inline error for any other file type
- File size limit: 500KB — show error if exceeded
- On valid file drop/select:
  - Show file name, size (in KB), and a green checkmark
  - Show a preview of the first 300 characters of the file content in a small scrollable box styled like a terminal/code block
  - Show a prominent "Generate Tickets →" button (indigo, full-width)
- On clicking Generate Tickets, call the onGenerate prop with the file content string
- Edge cases to handle:
  - Empty .md file (0 bytes): show error "The uploaded file is empty. Please upload a brief with content."
  - File with only whitespace: same error
  - Multiple files dropped: only process the first one, ignore the rest
  - User can clear the upload and start over with an "✕ Remove" button

FILE: src/utils/fileValidator.js
Export these functions:
- validateFile(file) → returns { valid: boolean, error: string | null }
  Checks: is File object present, extension is .md, size <= 512000 bytes, not empty
- readFileContent(file) → returns Promise<string>
  Uses FileReader to read as text

FILE: src/hooks/useFileUpload.js
Custom hook managing: file, fileContent, error, isReady
Exposes: handleFileDrop(files), handleFileSelect(e), clearFile()
Uses fileValidator internally

---

**Cursor**

Implementing the hook, validator, FileUpload, BriefPreview, and App wiring. Reading the current files.



Implementing the validator, hook, FileUpload, BriefPreview, and updating App to use the new hook API.



Clearing API errors when the user selects, drops, or removes a file.



Here is what was implemented.

### `src/utils/fileValidator.js`
- **`validateFile(file)`** — `{ valid, error }`: requires a `File`, name ending in **`.md`** (case-insensitive), size **≤ 512000** bytes, and **size &gt; 0** (with your empty-file copy). Wrong type / oversize use clear inline messages.
- **`readFileContent(file)`** — `Promise&lt;string&gt;` via `FileReader.readAsText`.
- **`EMPTY_MESSAGE`** — shared for 0-byte and whitespace-only content after read (handled in the hook).

### `src/hooks/useFileUpload.js`
- State: **`file`**, **`fileContent`**, **`error`**, **`isReady`** (`file` set and `fileContent.trim()` non-empty).
- **`handleFileDrop(files)`** — uses **`files[0]`** only.
- **`handleFileSelect(e)`** — first file from the input, resets `input.value`.
- **`clearFile()`** — clears `file`, `fileContent`, and `error`.
- After a passing **`validateFile`**, reads text; if **`!text.trim()`**, clears file state and sets **`EMPTY_MESSAGE`**.

### `src/components/FileUpload.jsx`
- Centered **`max-w-2xl`** zone: **dashed** `border-2`, **`rounded-xl`**, drop handlers with **`preventDefault`**.
- **Browse files** label + hidden **`accept=".md,text/markdown"`** input.
- Inline errors for validator issues; separate **`generationError`** for API failures (App clears it on new select/drop/remove).
- When **`isReady`**: name, **KB** size, **green** check icon, **✕ Remove**, **first 300 characters** in a small **`max-h-28`** dark **mono** preview with ellipsis if longer.
- Full-width **indigo** **“Generate Tickets →”** calls **`onGenerate(fileContent)`**.

### `src/components/BriefPreview.jsx`
- Full brief in a larger **terminal-style** block (`max-h-96`, mono, dark panel), **char count**, optional **`fileName`** in the title.

### `src/App.jsx`
- Uses **`useFileUpload()`**, passes hook fields into **`FileUpload`**, wraps handlers to **`setError(null)`** on new upload actions, and passes **`fileContent` / `file?.name`** into **`BriefPreview`**. **`handleGenerate`** takes the string from **`onGenerate`** and runs ticket generation.

Lint and build both pass.

---

**User**

Build the AI service layer. This is the most critical part — follow these instructions exactly.

FILE: src/constants/systemPrompt.js
Export a constant SYSTEM_PROMPT with this exact content:

"""
You are an expert software project manager and technical architect specializing in web development. Your job is to convert client briefs into structured, developer-ready Jira-style tickets.

CRITICAL RULES — NEVER VIOLATE THESE:
1. NEVER make assumptions about unclear requirements. If anything is ambiguous, vague, or missing, you MUST ask for clarification instead of guessing.
2. Only generate tickets when you have enough clarity to define concrete acceptance criteria.
3. All output tickets must be for WEB DEVELOPMENT only (frontend, backend APIs, database schema, deployment). Ignore any non-web requirements.
4. Every ticket must have clear, testable acceptance criteria.
5. Dependencies between tickets must be explicitly identified.

AMBIGUITY DETECTION — Flag clarification if:
- Tech stack is not mentioned (framework, language, hosting)
- User roles/permissions are undefined but implied
- Data models are referenced but not described
- Third-party integrations are mentioned without specifics
- Performance requirements are missing for data-heavy features
- Design/UI requirements have no mockups or description

OUTPUT FORMAT — You must ALWAYS return a single valid JSON object. No markdown, no explanation, just raw JSON.

If clarification is needed:
{
  "status": "clarification_needed",
  "summary": "Brief one-paragraph summary of what you understood",
  "clarificationQuestions": [
    {
      "id": "Q1",
      "category": "Tech Stack | User Roles | Data Model | Integrations | Design | Scope",
      "question": "specific question here",
      "whyItMatters": "short explanation of how this affects implementation"
    }
  ]
}

If brief is clear enough:
{
  "status": "success",
  "projectOverview": "2-3 sentence project summary",
  "techStack": ["list", "of", "recommended", "or", "specified", "technologies"],
  "totalEstimate": "X story points / ~Y days",
  "epics": [
    {
      "id": "E-1",
      "title": "Epic title",
      "description": "What this epic covers",
      "tickets": [
        {
          "id": "T-1",
          "epicId": "E-1",
          "title": "Short imperative ticket title",
          "type": "feature | task | chore | spike",
          "priority": "high | medium | low",
          "description": "What needs to be built and why",
          "acceptanceCriteria": [
            "Given [context] when [action] then [outcome]"
          ],
          "technicalNotes": "Implementation hints, patterns to use, gotchas",
          "storyPoints": 1,
          "dependencies": ["T-X"]
        }
      ]
    }
  ]
}

Story point scale: 1=trivial, 2=small, 3=medium, 5=large, 8=very large, 13=needs splitting.
"""

FILE: src/services/openai.js
Import OpenAI from 'openai'.
Initialize client with apiKey from import.meta.env.VITE_OPENAI_API_KEY and dangerouslyAllowBrowser: true.

Export async function generateTickets(briefContent):
- Validate briefContent is a non-empty string, throw Error("No brief content provided") if not
- Call openai.chat.completions.create with:
  - model: "gpt-4.1-mini"
  - max_tokens: 4000
  - temperature: 0.2
  - response_format: { type: "json_object" }
  - messages: [{ role: "system", content: SYSTEM_PROMPT }, { role: "user", content: `Process this client brief and return the JSON output:\n\n${briefContent}` }]
- Parse the JSON response from choices[0].message.content
- Validate the parsed object has a "status" field
- Return the parsed object
- Wrap in try/catch — on error throw a new Error with a user-friendly message:
  - 401: "Invalid API key. Check your .env file."
  - 429: "Rate limit reached. Please wait a moment and try again."
  - 500+: "OpenAI service error. Please try again."
  - Network error: "Network error. Check your internet connection."
  - JSON parse error: "AI returned an unexpected response format."

FILE: src/hooks/useTicketGeneration.js
Custom hook managing: isLoading, error, result (the full parsed JSON or null)
Exposes: generateFromBrief(content), reset()
Uses generateTickets() from services/openai.js internally
Handles all async state transitions

---

**Cursor**

Implementing the AI service layer and updating all consumers to the new hook and response shape.



Implementing `SYSTEM_PROMPT`, `generateTickets` with error mapping, the hook, and updating App and board components for the new response shape.



Here is what was implemented.

### `src/constants/systemPrompt.js`
- Exports **`SYSTEM_PROMPT`** as a single template string matching your spec (rules, ambiguity list, both JSON shapes, story-point scale).

### `src/services/openai.js`
- **`import OpenAI from 'openai'`**
- Shared **`client`** with `apiKey: import.meta.env.VITE_OPENAI_API_KEY` and **`dangerouslyAllowBrowser: true`**
- **`generateTickets(briefContent)`**:
  - Throws **`Error("No brief content provided")`** if `briefContent` is not a non-empty string (`trim()`).
  - Calls **`chat.completions.create`** with `gpt-4.1-mini`, **`max_tokens: 4000`**, **`temperature: 0.2`**, **`response_format: { type: "json_object" }`**, and the specified **`messages`** (system = `SYSTEM_PROMPT`, user = your template + brief).
  - **`JSON.parse`** on `choices[0].message.content`; throws **`"AI returned an unexpected response format."`** on parse failure or if **`status`** is missing on the parsed object.
  - Returns the parsed object.
  - **`try/catch`** maps errors to:
    - **401** / `invalid_api_key` → *Invalid API key…*
    - **429** → *Rate limit…*
    - **≥500** → *OpenAI service error…*
    - **Network-style** (`TypeError`, “failed to fetch”, etc.) → *Network error…*
    - Empty model content → *OpenAI service error…* (same message as 500+ case)

### `src/hooks/useTicketGeneration.js`
- State: **`isLoading`**, **`error`**, **`result`**
- **`generateFromBrief(content)`**: clears `error`/`result`, sets loading, calls **`generateTickets`**, stores **`result`** or **`error`**, rethrows on failure
- **`reset()`**: clears all three

### App / UI wiring
- **`App.jsx`** uses the hook (`generateFromBrief`, `reset`, `isLoading`, `generationError`, `result`), shows **`LoadingState`** when **`isLoading`**, and passes **`result`** into **`TicketBoard`**.
- **`TicketBoard`**, **`ExportBar`**, **`ClarificationPanel`**, **`TicketCard`**, **`EpicSection`**, and **`exportUtils`** were updated for the new **`clarification_needed` / `success`** payloads and export shape (`aiResult` in the export JSON).

### Other
- Removed unused **`src/utils/ticketParser.js`**.

`npm run lint` and `npm run build` both pass.

---

**User**

Build all the results display components.

FILE: src/components/ClarificationPanel.jsx
Props: { summary, questions, onReset }
- Show a yellow/amber banner at top: "⚠️ Clarification Needed Before Generating Tickets"
- Show the "summary" paragraph in a styled box
- Show each question as a card with:
  - Category badge (colored by category type)
  - The question text in bold
  - "Why it matters:" in smaller gray text
- At the bottom: a button "Upload Revised Brief" that calls onReset
- Design should feel like a helpful checklist, not an error

FILE: src/components/TicketCard.jsx
Props: { ticket }
- Card with white background, subtle border-l-4 colored by priority:
  - high: red, medium: amber, low: green
- Header row: ticket ID (monospace, gray), type badge, priority badge, story points badge (indigo)
- Title: bold, readable
- Collapsible sections (use useState for open/close with a chevron icon ▾):
  - "Description" — always visible by default
  - "Acceptance Criteria" — list with ✓ prefix
  - "Technical Notes" — shown in a subtle code-style box
  - "Dependencies" — show as pill badges like "T-2", "T-5"
- All badges should be small, rounded-full pills

FILE: src/components/EpicSection.jsx
Props: { epic }
- Epic header: indigo background section divider with Epic ID + title + description
- Render all tickets using TicketCard inside it
- Show ticket count badge

FILE: src/components/TicketBoard.jsx
Props: { result, onReset }
If result.status === "clarification_needed": render ClarificationPanel
If result.status === "success":
- Show a success summary bar: projectOverview, tech stack pills, total estimate
- Render ExportBar component
- Render each epic using EpicSection
- At the bottom: "Start Over" button that calls onReset

FILE: src/components/ExportBar.jsx
Props: { result }
A sticky or top-positioned bar with two export buttons:
1. "Copy JSON" — copies the full JSON result to clipboard, shows "Copied ✓" for 2 seconds
2. "Export as Markdown" — uses exportUtils to generate and download a .md file

FILE: src/utils/exportUtils.js
Export function exportAsMarkdown(result):
- Generates a well-formatted markdown string:
  - H1: Project Overview
  - Tech stack as inline code list
  - For each epic: H2, description, then each ticket as H3
  - Ticket body: Description, AC as checklist [ ], Technical Notes as blockquote, story points + priority + type as a metadata table
- Creates a Blob and triggers download as "tickets-export.md"

FILE: src/components/LoadingState.jsx
- Centered spinner (CSS animation, no library)
- Animated text cycling through these messages every 2 seconds:
  "Analyzing your brief..."
  "Identifying epics and features..."
  "Breaking down into developer tasks..."
  "Writing acceptance criteria..."
  "Estimating story points..."
- Subtle indigo progress pulse animation

---

**Cursor**

Implementing the results display components and updating App integration.



Implementing components and updating `App.jsx` to pass `onReset` only to `TicketBoard`.



Here is what was implemented.

### `ClarificationPanel.jsx` (`summary`, `questions`, `onReset`)
- Amber gradient banner: **⚠️ Clarification Needed Before Generating Tickets** plus short helper copy.
- **Summary** in a white card.
- Each item as a white **card** with category **badge** (rules map keywords like Tech, Roles, Data, Integrations, Design, Stack).
- **Question** in bold; **Why it matters:** in smaller gray text.
- **Upload Revised Brief** (indigo) calls **`onReset`**.

### `TicketCard.jsx` (`ticket`)
- White card, **`border-l-4`**: high → red, medium → amber, low → emerald.
- Header: monospace **id**, **type** / **priority** pills, **story points** in indigo.
- **Title** bold.
- Collapsible blocks (chevron **▾** / **▸**): **Description** (open by default), **Acceptance Criteria** (lines with **✓**), **Technical Notes** (dark mono panel), **Dependencies** (pill badges).

### `EpicSection.jsx` (`epic`)
- **Indigo** header (`bg-primary`) with epic **id**, **title**, **description**, and a **ticket count** pill.
- Tickets on a light background below.

### `TicketBoard.jsx` (`result`, `onReset`)
- **`clarification_needed`** → only **`ClarificationPanel`** (with **`onReset`**).
- **`success`** → success summary bar (overview, tech stack pills, estimate), **`ExportBar`**, **`EpicSection`** list, **Start Over** at the bottom.
- Unknown status → short message + **Start Over**.

### `ExportBar.jsx` (`result`)
- **Sticky** top bar (`sticky top-0`, backdrop blur).
- **Copy JSON** → `JSON.stringify(result, null, 2)`; label shows **Copied ✓** (or copy error) for **2s**.
- **Export as Markdown** → **`exportAsMarkdown(result)`**.

### `exportUtils.js`
- **`exportAsMarkdown(result)`**: builds markdown (H1 overview, inline \`tech\` list, **H2** epics + descriptions, **H3** tickets, metadata **table**, description, **`[ ]`** AC lines, **`>`** technical notes, dependency \`pills\`). Downloads **`tickets-export.md`** via `Blob`.

### `LoadingState.jsx`
- Centered **CSS spinner** + subtle **ping**.
- Message **rotates every 2s** through the five strings you listed.
- **Indigo** bar with **`indigoPulse`** keyframe animation.

### `App.jsx`
- **`TicketBoard`** now gets **`result`** and **`onReset={handleStartOver}`** only; removed unused **`briefContent`** state.

`npm run lint` and `npm run build` both succeed.

---

**User**

Wire everything together in App.jsx and handle all edge cases.

FILE: App.jsx — Complete implementation:

State: 
- view: "upload" | "processing" | "results" (useState, default "upload")
- briefContent: string | null
- result: object | null
- error: string | null

Handler: handleGenerate(content):
1. Set view to "processing", clear error
2. Call generateTickets(content) from services/openai.js
3. On success: set result, set view to "results"
4. On error: set error message, set view to "upload" (so user sees the error on the upload screen)

Handler: handleReset():
- Reset all state to initial values, set view to "upload"

Render logic:
- view === "upload": render FileUpload, and if error exists show an error toast/banner above it
- view === "processing": render LoadingState (full screen centered)
- view === "results": render TicketBoard with result and onReset

EDGE CASES to handle in the UI:

1. API key missing: In openai.js, before making any call, check if the env var is defined and non-empty. If not, throw Error("API key not configured. Add VITE_OPENAI_API_KEY to your .env file.") — display this prominently.

2. Brief too long: In handleGenerate, if content length > 15000 characters, show error: "Brief is too long (max ~15,000 characters). Please shorten or split the brief."

3. AI returns malformed JSON: Already handled in openai.js — show the parse error message.

4. User uploads a new file after seeing results: The "Start Over" flow must fully reset, including clearing any cached file in the upload component.

5. Empty epics array in success response: In TicketBoard, if epics array is empty or missing, show a warning: "The AI generated a success response but found no actionable tickets. Try providing a more detailed brief."

NAVBAR:
- Left: "BriefFlow" logo text in indigo-600 font-bold + lightning bolt emoji
- Right: a subtle badge "Powered by GPT-4.1 mini"
- Sticky top, white background, border-b

FINAL STYLING POLISH:
- Add subtle fade-in animation on view transitions using Tailwind's transition classes
- Ensure the entire app is responsive (works on screens 768px+)
- FileUpload zone should have a hover and drag-over visual state (border color change + bg tint)
- All error messages should use a red alert box with an ✕ dismiss button
- All cards should have hover:shadow-md transition

README.md — Create a clear README with:
- What the app does (2 sentences)
- Setup instructions: npm install, copy .env.example to .env, add key, npm run dev
- Usage instructions (3 steps)
- Note on supported file format (.md only)

---

**Cursor**

Implementing App wiring, openai API-key check, FileUpload/loading/results polish, TicketBoard empty-epics warning, and README.



Implementing changes: adding `ErrorAlert`, updating `openai.js`, `useFileUpload`, `App.jsx`, `FileUpload`, `TicketBoard`, `tailwind.config.js`, and `README.md`.



Here is what was implemented.

### `App.jsx`
- **State:** `view` (`"upload" | "processing" | "results"`), `briefContent` (`string | null`), `result`, `error` — all owned here; calls **`generateTickets`** from `services/openai.js` directly (the old hook file was removed).
- **`handleGenerate`:** clears **`error`**, rejects if **`content.length > 15_000`** with your exact copy, then sets **`processing`**, stores **`briefContent`**, awaits **`generateTickets`**, on success sets **`result`** + **`results`**, on failure sets **`error`** + **`upload`** and clears **`result`**.
- **`handleReset`:** `view → upload`, **`briefContent` / `result` / `error` → null**, **`clearFile()`** so the upload area is fully cleared.
- New/changed files also clear **`error`** and **`result`** on new file select/drop/remove so stale results do not linger.
- **Navbar:** sticky, white, border-b; left **BriefFlow ⚡** in **`text-indigo-600 font-bold`**; right pill **Powered by GPT-4.1 mini**.
- **Views:** **`animate-fadeIn`** + transition classes; upload errors in **`ErrorAlert`** above **`FileUpload`**; processing in a tall centered wrapper; results with accessible **`aria-label`** using **`briefContent`**.

### `ErrorAlert.jsx`
- Red alert row with **✕** dismiss.

### `openai.js`
- **`ensureApiKey()`** before the request: if missing/blank after trim, throws **`Error("API key not configured. Add VITE_OPENAI_API_KEY to your .env file.")`** (passed through in **`catch`** so it is not wrapped).

### `useFileUpload.js`
- **`clearUploadError`** for dismiss on validation errors.

### `FileUpload.jsx`
- No inline error UI; **drag-over** + **hover** styles on the drop zone; file card **`hover:shadow-md`**.

### `TicketBoard.jsx`
- Success with **no epics or no tickets:** shows: *“The AI generated a success response but found no actionable tickets. Try providing a more detailed brief.”*
- Summary / export / epics styling updated with **`hover:shadow-md`** where appropriate.
- Unknown status: **`ErrorAlert`** + **Start Over** (dismiss hides the alert only).

### Styling polish (`tailwind.config.js` + components)
- **`animate-fadeIn`** keyframes.
- **Cards:** **`transition-shadow duration-300 hover:shadow-md`** on **`BriefPreview`**, **`ClarificationPanel`** blocks, **`EpicSection`**, **`TicketCard`**, **`ExportBar`**.

### `README.md`
- Short product description, setup (**`npm install`**, **`.env`**, key, **`npm run dev`**), 3-step usage, **`.md` only** note, scripts, and a short security note about **`VITE_`** keys in the browser.

Lint and **`npm run build`** both pass.

---

**User**

how do i run it?

---

**Cursor**

From the project folder (`web_task`):

1. **Install dependencies** (first time only):  
   `npm install`

2. **API key**: copy `.env.example` to `.env` and set  
   `VITE_OPENAI_API_KEY=sk-...`  
   (your real key)

3. **Start the dev server**:  
   `npm run dev`

Vite will print a local URL (usually **http://localhost:5173**). Open that in the browser.

**Other commands**

- **Production build:** `npm run build`
- **Preview the build:** `npm run preview`

