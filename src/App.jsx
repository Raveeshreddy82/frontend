import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { ToastContainer } from './components/UI';

// Dashboards
import AdminDashboard from './pages/AdminDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';

// Shared Pages
import {
  StudentsPage,
  TeachersPage,
  AttendancePage,
  GradesPage,
  SchedulePage,
  ReportsPage,
  SettingsPage,
  NotificationsPage,
  MessagesPage,
  CoursesPage,
  MyGradesPage,
  MyAttendancePage,
} from './pages/Pages';

function PageRouter() {
  const { role, page } = useApp();

  const renderPage = () => {
    // Dashboard is role-specific
    if (page === 'dashboard') {
      if (role === 'admin') return <AdminDashboard />;
      if (role === 'teacher') return <TeacherDashboard />;
      if (role === 'student') return <StudentDashboard />;
    }

    // Shared pages
    switch (page) {
      case 'students':        return <StudentsPage />;
      case 'teachers':        return <TeachersPage />;
      case 'attendance':      return <AttendancePage />;
      case 'grades':          return <GradesPage />;
      case 'schedule':        return <SchedulePage />;
      case 'reports':         return <ReportsPage />;
      case 'settings':        return <SettingsPage />;
      case 'notifications':   return <NotificationsPage />;
      case 'messages':        return <MessagesPage />;
      case 'courses':         return <CoursesPage />;
      case 'my-grades':       return <MyGradesPage />;
      case 'my-attendance':   return <MyAttendancePage />;
      default:
        return <div className="page-enter" style={{ padding: 40, textAlign: 'center', color: 'var(--text3)' }}>
          Page not found
        </div>;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-area">
        <Header />
        <div className="page-content">
          {renderPage()}
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <PageRouter />
    </AppProvider>
  );
}
