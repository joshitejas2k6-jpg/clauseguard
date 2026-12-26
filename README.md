# ClauseGuard

A simple web app I built to learn and practice reading leases, job offers, and freelance contracts. It highlights risky clauses in plain English, gives a fairness score, and helps draft negotiation emails.

---

## Features
- **Sample Contracts:** Includes 3 pre-loaded contracts (Apartment Lease, Startup Job Offer, and Freelance MSA) to test things right away without any setup.
- **Highlighted Document View:** Color-codes clauses (High Risk, Watch Out, Fair) and syncs them with plain-English explanations on the side.
- **Fairness Score:** Shows a 0–100 score that updates live when you mark a clause as fixed.
- **Negotiation Email Drafts:** Generates an email based on the clauses you select, with tone options (Collaborative, Firm, Urgent). You can edit, copy, download as `.txt`, or open it in your mail app.
- **Redline Suggestions:** Shows risky clauses side-by-side with fairer replacement wording.
- **Version Compare (v1 vs. v2):** Compares two versions of a contract to check what changed and how the score improved.
- **File Upload:** Supports `.pdf`, `.txt`, and `.md` files, parsed locally in the browser using `pdfjs-dist`.
- **Optional AI Mode:** Works offline by default, with an option to add your own Google Gemini or OpenAI API key for custom analysis.
- **Export & Local History:** Export reports as Markdown, print/save as PDF, and view past scans saved in the browser.

---

## Tech Stack
- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4
- **Icons:** Lucide React
- **PDF Parsing:** `pdfjs-dist` (client-side, lazy-loaded)
- **Optional AI:** Google Gemini / OpenAI REST API (BYOK)

---

## Run Locally
```bash
npm install
npm run dev
```
Open `http://localhost:5173`.

## Build
```bash
npm run build
```
This creates a `dist/` folder that can be deployed to any static host (Vercel, Netlify, Cloudflare Pages, etc.) with no backend needed.

---

> *Disclaimer: This project is for learning and informational purposes only and is not legal advice.*
