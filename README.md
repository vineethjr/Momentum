# Momentum

**Live App:** [https://momentum-3mfm.vercel.app](https://momentum-3mfm.vercel.app)  
**Backend API:** [https://momentum-olive-zeta.vercel.app](https://momentum-olive-zeta.vercel.app)

## About

**Momentum** is a full-stack personal productivity and goal-tracking workspace designed to help you stay focused, organized, and consistent every day. It combines task management, a drag-and-drop Kanban board, goal milestone tracking, a built-in Pomodoro Focus Timer, and productivity analytics into a sleek dark-mode interface.

---

## Key Features

- **Dashboard & Momentum Score:** Daily overview with a weighted Momentum Score (`0–100`), completion streaks, overdue/due-today alerts, and active goal progress.
- **Tasks & Drag-and-Drop Kanban:** Switch seamlessly between a filterable Task List and a 3-column Kanban board (**To Do**, **In Progress**, **Completed**) powered by `@dnd-kit`.
- **Natural-Language Quick Add:** Type tasks like `Finish report tomorrow #Work !High @weekly` to auto-parse category, priority, due date, and recurrence (`daily`, `weekdays`, `weekly`).
- **Subtasks & Recurring Tasks:** Break tasks down into checkable steps and automatically schedule the next occurrence when recurring tasks are completed.
- **Goals & Milestones:** Create long-term goals, link tasks to them, and track completion percentage automatically.
- **Focus Mode (Pomodoro Timer):** Built-in 25m / 15m / 5m focus timer that logs deep-work minutes directly to any task.
- **Calendar & `.ics` Export:** Dark-themed monthly/weekly/day schedule with color-coded priorities and one-click `.ics` export for Google/Apple Calendar.
- **Command Palette (`Ctrl+K`):** Jump to any page, toggle Focus Mode, or quick-create a task from anywhere.
- **Statistics & Backup:** Interactive charts via Recharts and one-click JSON / `.ics` data export in Settings.

---

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router v7, `@dnd-kit/core`, `recharts`, `react-big-calendar`, `framer-motion`, `lucide-react`, Axios
- **Backend:** Python, Flask, Flask-SQLAlchemy, Flask-JWT-Extended, Flask-CORS, Gunicorn
- **Database:** SQLite (local / `/tmp` fallback) or PostgreSQL (`DATABASE_URL`)
- **Deployment:** Vercel (Frontend & Serverless Backend) / Render (`render.yaml`)

---

## Local Development

### 1. Backend
```bash
cd backend
python -m venv venv
# Windows: .\venv\Scripts\activate  |  macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
python app.py
```
The API runs on `http://127.0.0.1:5000`.

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
The app runs on `http://localhost:5173`.
