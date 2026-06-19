# Kidrove Workshop - Camp Registration Portal

A complete, responsive full-stack web application built for the Kidrove project. This application allows parents or users to safely submit summer camp registration enquiries through a validated frontend form, captures the data through an Express API server, and instantly routes the user to a secure live data-dashboard view.

## 🚀 Features

- **Dynamic Landing Page:** Features highly polished, responsive sections detailing camp outcomes, details, and an interactive FAQ accordion.
- **Client-Side Validation:** Custom form verification built using React + TypeScript ensuring clean name inputs, true email syntax patterns, and strict 10-digit phone number validation.
- **Robust Express API:** Custom backend architecture running server-side validation to filter bad payload inputs on port 5005.
- **In-Memory Server Storage:** Real-time persistence array capturing incoming entries securely.
- **Instant Client State Routing:** Zero-package conditional React routing that smoothly displays submitted live server records in a clean table view right after submission.

---

## 🛠️ Tech Stack

**Frontend:**
- React 19
- TypeScript
- Tailwind CSS v4
- Vite

**Backend:**
- Node.js
- Express.js
- Nodemon (Development Auto-refresh)
- CORS Middleware

---

## 💻 Local Setup Instructions

To run this project locally on your machine, follow these simple steps:

### 1. Structure Check
Ensure your folders are structured like this in the repository:
```text
kidrove-project/
├── backend/
├── frontend/
└── README.md

### 2. Run the Backend Server
Navigate to the backend folder, install dependencies, and start the development engine:
```bash
cd backend
npm install
npm run dev

Run the Frontend Client
Open a second terminal window, navigate to the frontend folder, install dependencies, and launch the Vite client:

Bash
cd frontend
npm install
npm run dev
