# Master Project Hub

A unified local launchpad and searchable project directory (**Master Project Command Center**) for browsing, filtering, and opening applications across the workspace.

---

## Features

- **Real-Time Search**: Filter projects dynamically by title, description, or technology tag (`#searchInput`).
- **Category Tabs**: Quick-filter across `All`, `AI / ML / Python`, `Full-Stack / Vite`, and `Security & Verification`.
- **23-Card Catalog Metadata (`app.js`)**: Each entry displays an icon, readiness badge, tech stack tags, target local URL/port, desktop shortcut name, and runner script path.
- **One-Click Launch Assist**: Clicking **Launch** on any card with an `http://...` URL opens the target address in a new tab and displays the exact desktop shortcut and `.bat` / `.ps1` runner instructions.
- **Zero-Build Frontend & Server**: Pure HTML/CSS/JS served by a minimal Node.js HTTP server (`serve.js`).

---

## Catalog Highlights

The hub indexes 23 workspace applications across three main categories:

- **AI / ML / Python**: *OmniSupport AI*, *VeriSign AI*, *GuardianAI*, *AeroFit AI*, *Fake Review Detector*, *AURA AI Career Guidance*, *CodeVerse AI*, *Code Review Agent*
- **Full-Stack / Vite**: *StudentOS Academic Workspace*, *StudentOS AI*, *Aegis LMS*, *StudyHub*, *Streak Ledger*, *BugSense IDE & Portfolio*, *BugSense Error Platform*, *EduGig Freelancer*, *InternNexus*, *REUNITE Lost & Found*
- **Security & Verification**: *VeriScan AI*, *Sentinel AI*, *GuardianSOS*, *StealthGuard SOS*, *Financial Verification*

---

## Directory Layout

```text
project-hub/
├── index.html          # Command Center layout, search bar & category filter tabs
├── style.css           # Dark neon-glow UI, responsive card grid & tag pills
├── app.js              # Project registry array, search/filter engine & launch modal
├── serve.js            # Zero-dependency Node.js HTTP server (default port 8006)
├── run.bat             # Windows launcher (PORT=8006 + auto-open browser)
├── run_hub.bat         # Wrapper calling RUN_ON_ANY_PC.bat
└── RUN_ON_ANY_PC.bat   # Portable launcher
```

---

## Configuration

| Variable | Default | Description |
| :--- | :--- | :--- |
| `PORT` | `8006` | HTTP listen port for `serve.js` |

To add or modify a project card, edit the `projects` array in `app.js` (`id`, `title`, `desc`, `icon`, `category`, `tags`, `port`, `shortcut`, `runner`).

---

## Quick Start

### Windows

```bat
run.bat
```

### Command Line

```bash
node serve.js
```

Navigate to **`http://127.0.0.1:8006`**.
