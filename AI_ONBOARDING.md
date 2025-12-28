# AI Onboarding: Apollo Pipeline

## 1. Project Overview
**Name**: Apollo Pipeline  
**Directory**: `raw-tam-ingest-to-gtm-dashboard`  
**Vision**: A streamlined tool for processing Apollo.io CSV exports. Users upload raw CSVs, preview the data in a spreadsheet-like interface, and send valid data to an enrichment pipeline (future state).

## 2. Tech Stack
*   **Framework**: Next.js 14+ (App Router)
*   **Language**: TypeScript (Strict Mode)
*   **Styling**: Tailwind CSS v4 (configured via `app/globals.css` with `@import "tailwindcss"`)
*   **Components**: Shadcn/ui (Neutral base color)
*   **State Management**: Zustand (`lib/store.ts`)
*   **CSV Parsing**: PapaParse (Client-side)

## 3. Architecture & User Flow
The application currently operates primarily client-side for the ingestion phase:

1.  **Upload (`/app/page.tsx`)**:
    *   Drag-and-drop zone acting as the entry point.
    *   Uses `PapaParse` to parse CSVs strictly in the browser.
    *   **Decision**: Client-side parsing was chosen for immediate feedback without server round-trips for large files.
    *   Redirects to `/preview` upon successful parse.

2.  **State Hand-off (`/lib/store.ts`)**:
    *   A Zustand store (`useCsvStore`) holds the parsed data (`data`, `headers`, `fileName`).
    *   **Why**: Avoids URL parameter bloat and complex prop drilling. Persists data during the session navigation.

3.  **Preview (`/app/preview/page.tsx`)**:
    *   Renders a table of the first 5 rows.
    *   **Visual Logic**: "Google Sheets" style clipping. Cells have `max-w-[200px]`, `overflow-hidden`, and `text-overflow: clip`. We intentionally avoid ellipses (`...`) to keep the layout rigid and dense.
    *   **Action**: "Start Pipeline" button currently mocks an async process (2s delay).

## 4. Key Directory Structure
```
/app
├── layout.tsx         # Root layout with <Navbar>
├── page.tsx           # Upload handling (Drag & Drop)
├── globals.css        # Tailwind v4 imports & Shadcn variables
└── preview
    └── page.tsx       # Data table and "Start" action
/components
├── Navbar.tsx         # Global navigation
└── ui/                # Shadcn primitives (Card, Button, Table, etc.)
/lib
├── store.ts           # Global Zustand state
└── utils.ts           # Class merging helper (run-of-the-mill Shadcn)
```

## 5. Development Guidelines
*   **Styling**: Use functional Tailwind classes. Do not use CSS modules unless strict isolation is required.
*   **Components**: Prefer composition. Keep page logic (data fetching/state) separate from presentation where possible, though simple pages can inline logic.
*   **Types**: Verify types against the Apollo schema. Currently, `any` is used for CSV rows (`data`), but strict interfaces should be introduced once the schema is locked.

## 6. Current Roadmap / Next Steps
The project is currently a **Frontend Skeleton** with functional ingestion logic. The next critical tasks for an AI agent would be:

1.  **Backend Integration**:
    *   Replace the mock `setTimeout` in `/preview/page.tsx` with a real API call.
    *   Likely endpoints: `POST /api/ingest` or integration with a Supabase Edge Function.
2.  **Validation**:
    *   Implement schema validation (Zod) to ensure the uploaded CSV matches expectation (e.g., checking for "Email", "LinkedIn Url" columns).
3.  **Large File Handling**:
    *   Current state stores everything in memory. For 10MB+ files, we may need a streaming approach or direct-to-storage upload (S3/Supabase Storage) before parsing.

## 7. Known specific context
*   **Table Visualization**: The user explicitly requested "clipping" behavior for table cells, not wrapping or ellipses. Do not "fix" this back to standard wrapping.
