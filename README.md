# ClauseGuard

> **Spot every hidden trap before you sign.**  
> ClauseGuard scans leases, job offers, and freelance contracts to highlight hidden traps in plain English, score fairness, and draft ready-to-send negotiation emails in seconds.

---

## Why It Wins (Hackathon Features)
- **Zero-Friction Live Demos:** 3 realistic pre-loaded contracts (Apartment Lease, Startup Job Offer, Freelance MSA) — instant wow factor with zero sign-up or API keys required.
- **Interactive Split-Screen Highlighting:** Color-coded document highlights (High Risk / Watch Out / Fair) synced bi-directionally with plain-English breakdown cards.
- **Live Fairness Score Simulator:** Mark any clause as **Fixed** and watch the 0–100 Fairness Score gauge update in real time.
- **One-Click Negotiation Email Builder:** Choose tone (Collaborative, Firm, Urgent), toggle clauses, edit live, copy, download `.txt`, or open directly in your mail app (`mailto:`).
- **Side-by-Side Redline Counter-Proposal:** View every original risky clause next to a drop-in fair replacement.
- **Contract Version Comparator (v1 vs. v2):** Verify which traps were actually fixed after negotiation (includes a 1-click **Load Revised Sample v2** demo showing the live score jump).
- **Real Client-Side PDF Parsing:** Drag & drop `.pdf`, `.txt`, or `.md` files — processed privately inside your browser via `pdfjs-dist`.
- **Optional Live AI Upgrade (BYOK):** Plug in a Google Gemini or OpenAI API key in the top-right Engine settings for arbitrary LLM analysis while defaulting to the rock-solid offline Instant Engine.
- **Export & History:** Download clean Markdown reports, print/save to PDF, and revisit past scans stored locally.

---

## Tech Stack
- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4
- **Icons:** Lucide React
- **PDF Parsing:** `pdfjs-dist` (client-side, lazy-loaded)
- **Optional AI:** Google Gemini / OpenAI REST API (Bring Your Own Key)

---

## Run Locally
```bash
npm install
npm run dev
```
Open `http://localhost:5173`.

## Build & Deploy (Vercel / Netlify / Cloudflare Pages)
```bash
npm run build
```
Deploy the generated `dist/` folder directly — zero backend configuration required.

---

## 45-Second Pitch Script
1. Open **ClauseGuard** → click **"Try Sample Apartment Lease."**
2. Point at the animated **Fairness Score** gauge and red/amber/green highlighted contract.
3. Click the **Security Deposit** trap → show *Plain English*, *Why it matters*, and click **Mark Fixed** so judges watch the score jump live.
4. Click **Compare v2** → click **Load Revised Sample v2** to show the score jump from **v1 → v2**.
5. Click **Draft Negotiation Email** → toggle tone & copy the ready-to-send email.

---

> *Disclaimer: ClauseGuard is for informational and educational purposes only and does not constitute legal advice.*
