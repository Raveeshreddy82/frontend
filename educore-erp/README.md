# EduCore ERP — Educational Management System
### FSAD-PS13 · Vite + React · Light Mode

A full-featured, role-based ERP frontend for educational institutions built with React 18 + Vite.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🎭 Roles & Dashboards

| Role | Dashboard | Key Features |
|------|-----------|-------------|
| **Admin** | Enrollment charts, attendance overview, pending actions, system health | Students, Teachers, Attendance, Grades, Schedule, Reports, Settings |
| **Teacher** | Today's classes, attendance rates, submissions | Courses, Attendance, Grade Entry, Schedule |
| **Student** | Welcome banner + GPA, performance radar, attendance calendar | My Grades, My Attendance, Timetable |

> Switch roles using the **role switcher** in the sidebar.

---

## 📁 Project Structure

```
educore-erp/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # Root app + page router
    ├── index.css             # Global design system
    ├── context/
    │   └── AppContext.jsx    # Global state (role, page, toasts)
    ├── data/
    │   └── mockData.js       # All mock data & helpers
    ├── components/
    │   ├── Sidebar.jsx       # Navigation sidebar
    │   ├── Header.jsx        # Top header bar
    │   └── UI.jsx            # Shared UI components
    └── pages/
        ├── AdminDashboard.jsx
        ├── TeacherDashboard.jsx
        ├── StudentDashboard.jsx
        └── Pages.jsx         # All other pages
```

---

## 🎨 Design System

- **Fonts**: Playfair Display (headings) + Plus Jakarta Sans (body) + JetBrains Mono (code)
- **Palette**: Warm Ivory background, Deep Teal primary, Terracotta accent
- **Theme**: Elegant light mode with warm neutral tones
- **Charts**: Recharts (Bar, Line, Radar)

---

## ✨ Features

- ✅ Role-based navigation (Admin / Teacher / Student)
- ✅ Interactive dashboards per role
- ✅ Student & Teacher management tables with search
- ✅ Live attendance marking (P/A/L per student)
- ✅ Attendance calendar heatmap
- ✅ Editable grade entry with live totals
- ✅ Weekly timetable grid
- ✅ Report generation cards
- ✅ ERP settings & role management
- ✅ Notification center
- ✅ Internal messaging
- ✅ Toast notifications
- ✅ Add Student modal form
- ✅ Recharts bar, line, and radar charts
