# HR Management UI

React frontend for the HR Management API.

Location: `/Users/bharatkhetan/hrmanagementUI`

## Features

- **Login** — frontend-only auth (username: `HR`, password: `password`); shows match/error in UI
- **Employees** — listing with pagination; **Create employee** button in header; confirm dialogs for create/delete
- **Salary stats** — optional filters; max and/or min salary

## Run

**Terminal 1 — API** (`/Users/bharatkhetan/hrmanagement`):

```bash
npm start
```

**Terminal 2 — UI**:

```bash
cd /Users/bharatkhetan/hrmanagementUI
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

Vite proxies `/employees` and `/metaData` to `http://localhost:3000`.

Set `VITE_API_URL=http://localhost:3000` in `.env` if not using the dev proxy.
