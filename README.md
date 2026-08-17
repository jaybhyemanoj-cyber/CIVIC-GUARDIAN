# CIVIC GUARDIAN
### "See it. Snap it. Fix it."
> **AI-powered civic issue reporting and resolution platform for Nagpur, Maharashtra.**

---

## 🌟 Overview

**Civic Guardian** transforms modern civic infrastructure maintenance into a seamless, autonomous 4-stage pipeline:

$$\text{Photo} \longrightarrow \text{AI Detection} \longrightarrow \text{Location \& Risk Engine} \longrightarrow \text{Duplicate Check} \longrightarrow \text{Smart Routing} \longrightarrow \text{Officer Dispatch} \longrightarrow \text{Field Repair} \longrightarrow \text{AI Verification} \longrightarrow \text{Resolved}$$

---

## 🚀 Key Features

1. **Autonomous AI Defect Detection**
   - Instant visual scanning for 6 core municipal defect categories: **Pothole, Garbage Dump, Malfunctioning Streetlight, Water Leakage, Waterlogging, Road Damage**.
   - Generates confidence rating %, bounding box coordinates, detected surface features, and severity rating.

2. **Transparent 5-Pillar Risk Engine**
   - Dynamic 0–100 scoring based on:
     - **Severity Points**: Max 30
     - **Traffic Risk (Arterial Corridor)**: Max 25
     - **Near Sensitive Location (Hospital, School, Square)**: Max 20
     - **Nearby Duplicate Counts**: Max 15
     - **Report Age**: Max 10
   - Classifies priority into **CRITICAL** ($80-100$), **HIGH** ($60-79$), **MEDIUM** ($40-59$), and **LOW** ($0-39$).

3. **Geographic Duplicate Detection (Haversine)**
   - Computes real-time Haversine distance matrix against active database reports.
   - Identifies duplicates within a **100-meter radius** of identical category and prompts citizens with `[ Support Existing Report ]` to boost ticket priority.

4. **Smart Department Routing**
   - Routes issues directly to appropriate Nagpur Municipal Corporation (NMC) operational departments:
     - Pothole / Road Damage $\longrightarrow$ **Road/Public Works**
     - Garbage Overflow $\longrightarrow$ **Solid Waste Management**
     - Dark Streetlight $\longrightarrow$ **Electrical**
     - Pipeline Burst $\longrightarrow$ **Public Health Engineering**
     - Waterlogging $\longrightarrow$ **Drainage / Water**

5. **Simulated Mock NMC Integration**
   - Generates tracking ticket receipts (e.g. `NMC-CG-10245`) with status `REGISTERED` and payload verification.
   - Clearly labeled in UI as **PROTOTYPE / SIMULATED NMC INTEGRATION**.

6. **Officer Command Center & Smart Assignment**
   - High-density priority queue sorted by Risk Score with SLA timer indicators.
   - Recommends best field worker team (e.g. **Road Team B**) based on active workload count and proximity.

7. **Field Worker Workflow & AI Repair Verification**
   - Simple mobile interface for workers to navigate to site, start task, and upload after-repair photo.
   - Autonomous AI comparison measures surface restoration (95% confidence, 96% location match) and auto-transitions ticket status: **VERIFIED $\longrightarrow$ RESOLVED**.

8. **1-Click Guided Demo Runner (`🚀 Start Demo`)**
   - Automates the full end-to-end civic issue lifecycle in **2–3 minutes** across Citizen, Officer, and Worker roles.

9. **Civic Pulse & Interactive Leaflet Map**
   - Nagpur city health index (**85%**), category sector health, weekly reported vs. resolved trends, and risk-colored Leaflet map pin markers.

---

## 🛠 Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS v3, Lucide Icons, Leaflet, OpenStreetMap.
- **Backend**: FastAPI (Python 3.13), Uvicorn, Pydantic v2, SQLAlchemy.
- **Database**: SQLite (`civic_guardian.db`) auto-seeded with 15 realistic Nagpur demo reports across Medical Square, Sitabuldi, Dharampeth, Sadar, Wardha Road, etc.
- **AI Abstraction**: Modular `AIService` supporting PyTorch/YOLO model inference with deterministic demo fallback ("AI Demo Analysis").

---

## ⚙️ Architecture

```
VNIT HACKTHON/
├── backend/
│   ├── main.py                  # FastAPI app & endpoints
│   ├── database.py              # SQLite SQLAlchemy connection
│   ├── models.py                # Database models (Report, Department, Worker, etc.)
│   ├── schemas.py               # Pydantic v2 validation models
│   ├── ai_service.py            # AI vision detection & repair verification engine
│   ├── risk_engine.py           # Transparent risk score calculator (0-100)
│   ├── routing_service.py       # Department routing rules
│   ├── duplicate_service.py     # Haversine 100m duplicate detector
│   ├── assignment_service.py    # Workload & proximity worker assignment
│   ├── verification_service.py  # AI Before vs After surface comparator
│   ├── nmc_mock_service.py      # Simulated NMC complaint ticket generator
│   └── seed_data.py             # 15 pre-populated Nagpur civic reports
├── frontend/
│   ├── src/
│   │   ├── components/          # Navbar, RoleSelector, AIScannerModal, RepairVerificationModal, LeafletMap, DemoRunner
│   │   ├── pages/               # CitizenHome, ReportProblem, MyReports, OfficerDashboard, FieldWorkerDashboard, CivicMapPage, CivicPulsePage
│   │   ├── services/            # API client with offline fallback support
│   │   ├── types/               # TypeScript interfaces
│   │   ├── App.tsx              # Main App router & role switcher
│   │   └── index.css            # Tailwind directives & design system
└── README.md
```

---

## ⚡ Quick Start & Run Commands

### 1. Start Backend (FastAPI + SQLite)
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```
*Backend API runs at: http://127.0.0.1:8000 (Auto-seeds 15 Nagpur demo reports on startup)*

### 2. Start Frontend (Vite + React)
```bash
cd frontend
npm install
npm run dev -- --host 127.0.0.1 --port 5173
```
*Frontend runs at: http://127.0.0.1:5173*

---

## 🎬 Guided Demo Workflow (2–3 Minutes)

1. Open `http://127.0.0.1:5173`.
2. Click **`🚀 Start Demo`** in the top navigation bar.
3. Watch the automated 8-step interactive tour:
   - **Step 1**: Citizen photo capture near Medical Square, Nagpur.
   - **Step 2**: AI scanning animation detects **Large Pothole** (94% confidence).
   - **Step 3**: Risk Engine calculates **Risk Score 91 / 100 [CRITICAL]**.
   - **Step 4**: Haversine check finds 23 duplicate reports and routes to **Road/Public Works**.
   - **Step 5**: Civic Ticket `CG-10245` & Mock NMC Receipt `NMC-CG-10245` generated.
   - **Step 6**: Role switches to **Officer**, showing priority queue and assigning **Road Team B**.
   - **Step 7**: Role switches to **Field Worker**, task starts (`IN_PROGRESS`).
   - **Step 8**: Worker uploads after photo, triggering AI Repair Verification (95% match) $\longrightarrow$ **VERIFIED / RESOLVED**.

---

## 📄 API Documentation Summary

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/reports` | Get all civic reports (supports filter by status/priority/category) |
| `GET` | `/api/reports/{id}` | Get report by ID |
| `POST` | `/api/reports/analyze` | AI image vision detection |
| `POST` | `/api/reports/assess` | Draft report risk calculation & duplicate assessment |
| `POST` | `/api/reports` | Create new civic report + generate mock NMC receipt |
| `POST` | `/api/reports/{id}/assign` | Assign field worker team to report |
| `POST` | `/api/reports/{id}/start` | Mark task in progress |
| `POST` | `/api/reports/{id}/verify` | Run AI repair verification & resolve ticket |
| `GET` | `/api/dashboard` | Officer command center statistics & priority queue |
| `GET` | `/api/civic-pulse` | Nagpur city health index & weekly trends |
| `POST` | `/api/mock-nmc/complaints` | Mock NMC complaint registration portal endpoint |

---

## ⚠️ Disclaimer & Hackathon Note

> **IMPORTANT**: NMC integration is simulated for this hackathon prototype. Production integration would require official authorization and API access from Nagpur Municipal Corporation (NMC).
