import React from 'react';
import { useApp } from '../context/AppContext';

const PAGE_LABELS = {
  dashboard: 'Dashboard',
  students: 'Students',
  teachers: 'Teachers',
  attendance: 'Attendance',
  grades: 'Grades',
  schedule: 'Timetable',
  reports: 'Reports & Analytics',
  settings: 'ERP Settings',
  messages: 'Messages',
  notifications: 'Notifications',
  courses: 'My Courses',
  'my-grades': 'My Grades',
  'my-attendance': 'My Attendance',
};

const PAGE_SUBTITLES = {
  dashboard: 'Welcome back — here\'s what\'s happening today',
  students: 'Manage student records and academic profiles',
  teachers: 'Faculty directory and workload management',
  attendance: 'Mark and monitor class attendance',
  grades: 'Enter and review student grades',
  schedule: 'Spring 2026 class timetable',
  reports: 'Generate and export institutional reports',
  settings: 'Configure ERP settings and permissions',
  messages: 'Internal communication platform',
  notifications: 'System alerts and announcements',
  courses: 'Manage your assigned courses',
  'my-grades': 'Your academic performance this semester',
  'my-attendance': 'Your attendance record and history',
};

export default function Header() {
  const { page, setPage, role, toast } = useApp();

  const addLabel = { students: 'Add Student', teachers: 'Add Teacher', courses: 'Add Course' };

  return (
    <header className="page-header">
      <div>
        <div className="header-title">{PAGE_LABELS[page] || page}</div>
        <div className="header-subtitle">{PAGE_SUBTITLES[page] || ''}</div>
      </div>

      <div className="search-input-wrap">
        <span style={{ color: 'var(--text3)', fontSize: 14 }}>🔍</span>
        <input type="text" placeholder="Search students, courses, reports…" />
      </div>

      <div className="flex-center gap-8">
        {(role === 'admin' || role === 'teacher') && addLabel[page] && (
          <button className="btn btn-primary btn-sm" onClick={() => toast(`${addLabel[page]} form opened`, 'info')}>
            + {addLabel[page]}
          </button>
        )}

        <button className="icon-btn" onClick={() => setPage('notifications')}>
          🔔
          <span className="notif-dot" />
        </button>

        <button className="icon-btn" onClick={() => setPage('messages')}>
          💬
        </button>
      </div>
    </header>
  );
}
