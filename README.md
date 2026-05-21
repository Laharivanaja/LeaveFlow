# 📅 LeaveFlow - Full-Stack Leave & Attendance Management System

LeaveFlow is a secure, role-based internal corporate dashboard built to streamline employee daily check-ins, check-outs, and leave workflow allocations. The application features three distinct access tiers (Employee, Manager, and Admin), protected by JWT authentication and managed via a local relational SQLite database.

---

## 🚀 Key Features

### 👤 Employee Workspace
* **Daily Attendance Logger:** One-click secure check-in and check-out punches. Enforces database constraints to prevent double check-ins or checking out without an active session.
* **Leave Application Gateway:** Dynamic leave filing interface with automated business validation to block overlapping leave date ranges.

### 👔 Manager Evaluation Center
* **Real-Time Review Panel:** Pulls pending leave applications dynamically using relational SQL joins.
* **One-Click Actions:** Allows managers to securely `Approve` or `Reject` submissions, updating data states instantly and archiving records.

### 🛡️ Admin Control Tower
* **Workforce Statistics:** Live summary metric counters computing aggregate operational numbers across the company.
* **Live Master Feed:** Audits a real-time running stream of every single employee attendance check-in and out event logged in the system.

---

## 🛠️ Tech Stack & Architecture

### Frontend (Client)
* **Framework:** React 18 (Scaffolded with Vite for ultra-fast bundling)
* **Routing:** React Router DOM v6 (Implements a strict conditional `ProtectedRoute` gate)
* **State Management:** React Context API (`AuthContext`) for persistent storage token rehydration
* **HTTP Client:** Axios for asynchronous backend REST API transactions

### Backend (Server)
* **Runtime Environment:** Node.js with Express.js
* **Database:** SQLite3 (Local relational SQL file instance)
* **Security:** JSON Web Tokens (JWT) for session authorization & Bcrypt.js for database password hashing

---

## 📂 Project Structure

```text
LeaveFlow/
├── backend/
│   ├── node_modules/
│   ├── database.sqlite       # Local SQLite Database instance
│   ├── server.js             # Core Express API configurations
│   ├── seed.js               # Automatic database testing mock seeder
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/       # Core layout wrappers (ProtectedRoute.jsx)
│   │   ├── context/          # Global application state (AuthContext.jsx)
│   │   ├── pages/            # View interfaces (Login, Employee, Manager, Admin)
│   │   ├── App.jsx           # Central routing map engine
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── .gitignore