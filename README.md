# PropertyReg

PropertyReg is a secure digital portal for registering and managing property records. It provides a web frontend for users and a backend API that handles data storage and business logic.

**Live demo**
- Frontend: https://propertyreg.2411301001.workers.dev
- Backend API: https://propertyreg.onrender.com

## Features

- Secure property registration through a web portal
- [Owner/property details capture, e.g. name, address, parcel ID, documents]
- [User authentication and role-based access]
- [Search and view of registered properties]
- [Document upload and verification]

## Architecture
────────────────────────┐        HTTPS / JSON        ┌──────────────────────────┐
│  Frontend               │ ─────────────────────────▶ │  Backend API             │
│  Cloudflare Workers     │                            │  Render                  │
│  (propertyreg.          │ ◀───────────────────────── │  (propertyreg.onrender   │
│   2411301001.workers.dev)│                           │   .com)                  │
└─────────────────────────┘  
└──────────────────────────┘

Code:
- **Frontend:** Deployed on Cloudflare Workers.
- **Backend:** Deployed on Render.
- **Communication:** The frontend calls the backend's REST API over HTTPS.

## Tech Stack

- **Frontend:** [e.g. React / Vite / plain HTML-JS]
- **Backend:** [e.g. Node.js + Express / Python + FastAPI]
- **Database:** [e.g. PostgreSQL / MongoDB]
- **Hosting:** Cloudflare Workers (frontend), Render (backend)

## Project Structure
propertyreg/
├── frontend/          # Web client deployed to Cloudflare Workers
│   ├── src/
│   └── wrangler.toml
├── backend/           # API server deployed to Render
│   ├── src/
│   └── package.json
└── README.md

Code:
## Getting Started

### Prerequisites

- Node.js [version] or Python [version]
- npm / yarn / pip
- A database instance (local or hosted)
- Cloudflare account with Wrangler CLI (for frontend deployment)
- Render account (for backend deployment)

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/propertyreg.git
cd propertyreg



