# VibeShield AI — Local Zero-Knowledge Security Auditor

> **Instant, browser-based SAST & credential protection engine that audits codebases 100% locally with no payment gate.**

---

## 📌 Overview

During fast-paced development and AI agent coding workflows, developers frequently commit hardcoded API keys, database credentials, and security bugs (SQL Injection, XSS, unsafe `eval()`, unclosed/silent errors) into code repositories.

**VibeShield AI** scans codebase folders, ZIP archives, individual files, pasted snippets, and public GitHub repositories and immediately unlocks the full security report, severity breakdown, safe code fixes, full replaceable file preview, and printable audit certificate.

---

## ✨ Features

1. **Multiple Input Modes:** Upload a folder, ZIP archive, individual source files, paste raw code, or scan a public GitHub repository URL (`/api/github-fetch`).
2. **Instant Results:** Full line-level findings, security score (0–100), grade (`A+` / `C` / `F`), and severity filters (`All`, `Critical`, `High`, `Medium`, `Low`).
3. **Copy-Paste Safe Fixes:** Side-by-side unsafe vs. safe code snippets plus a full replaceable file code modal.
4. **Printable Audit Certificate & PDF Report:** Built-in printable security audit certificate and PDF export (`window.print()`).
5. **Optional Server-Side LLM Upload Route:** `/api/upload` supports ZIP scanning with Gemini (`GEMINI_API_KEY`) or OpenAI (`OPENAI_API_KEY`), with a heuristic fallback.

---

## 💻 Instructions to Run & Test Locally

```bash
# 1. Clone the repository
git clone https://github.com/NickXBT/securityscanner.git
cd securityscanner

# 2. Install dependencies
npm install

# 3. Start local server
npm run dev

# 4. Open in browser
http://localhost:3000
```

---

## 🛠️ Tech Stack

* **Frontend Framework:** Next.js 16 (Turbopack), React 19, TypeScript
* **Styling & UI:** Tailwind CSS, Framer Motion, Lucide Icons
* **SAST Engine:** JSZip API, Custom Character-Offset Locator
* **Deployment:** Vercel Production Cloud
