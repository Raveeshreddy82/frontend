// ============================================================
//  MOCK DATA
// ============================================================

export const ROLES = {
  admin: {
    id: 'admin',
    name: 'Dr. Eleanor Hayes',
    role: 'System Administrator',
    initials: 'EH',
    department: 'Administration',
  },
  teacher: {
    id: 'teacher',
    name: 'Prof. Samuel Okafor',
    role: 'Senior Faculty · CS Dept',
    initials: 'SO',
    department: 'Computer Science',
  },
  student: {
    id: 'student',
    name: 'Aanya Sharma',
    role: 'CS Year 2 · STU-2024-0142',
    initials: 'AS',
    department: 'Computer Science',
  },
};

export const NAV_CONFIG = {
  admin: [
    {
      section: 'Overview',
      items: [
        { id: 'dashboard', icon: 'LayoutDashboard', label: 'Dashboard' },
        { id: 'reports', icon: 'BarChart2', label: 'Reports & Analytics' },
      ],
    },
    {
      section: 'Academic Management',
      items: [
        { id: 'students', icon: 'Users', label: 'Students', badge: null },
        { id: 'teachers', icon: 'GraduationCap', label: 'Teachers' },
        { id: 'attendance', icon: 'ClipboardList', label: 'Attendance' },
        { id: 'grades', icon: 'BookOpen', label: 'Grades' },
        { id: 'schedule', icon: 'Calendar', label: 'Timetable' },
      ],
    },
    {
      section: 'System',
      items: [
        { id: 'messages', icon: 'MessageSquare', label: 'Messages', badge: 3 },
        { id: 'notifications', icon: 'Bell', label: 'Notifications', badge: 5 },
        { id: 'settings', icon: 'Settings', label: 'ERP Settings' },
      ],
    },
  ],
  teacher: [
    {
      section: 'Overview',
      items: [
        { id: 'dashboard', icon: 'LayoutDashboard', label: 'Dashboard' },
      ],
    },
    {
      section: 'Teaching',
      items: [
        { id: 'courses', icon: 'BookOpen', label: 'My Courses' },
        { id: 'attendance', icon: 'ClipboardList', label: 'Mark Attendance' },
        { id: 'grades', icon: 'PenLine', label: 'Grade Entry' },
        { id: 'schedule', icon: 'Calendar', label: 'My Schedule' },
      ],
    },
    {
      section: 'Communication',
      items: [
        { id: 'messages', icon: 'MessageSquare', label: 'Messages', badge: 2 },
        { id: 'notifications', icon: 'Bell', label: 'Notifications', badge: 1 },
      ],
    },
  ],
  student: [
    {
      section: 'Overview',
      items: [
        { id: 'dashboard', icon: 'LayoutDashboard', label: 'Dashboard' },
      ],
    },
    {
      section: 'My Academics',
      items: [
        { id: 'my-grades', icon: 'TrendingUp', label: 'My Grades' },
        { id: 'my-attendance', icon: 'ClipboardList', label: 'My Attendance' },
        { id: 'schedule', icon: 'Calendar', label: 'My Timetable' },
      ],
    },
    {
      section: 'Communication',
      items: [
        { id: 'messages', icon: 'MessageSquare', label: 'Messages' },
        { id: 'notifications', icon: 'Bell', label: 'Notifications', badge: 2 },
      ],
    },
  ],
};

export const STUDENTS = [
  { id: 'STU-001', name: 'Alice Johnson', course: 'Computer Science', year: 2, att: 92, gpa: 3.8, status: 'Active', email: 'alice@edu.ac' },
  { id: 'STU-002', name: 'Bob Williams', course: 'Mathematics', year: 3, att: 78, gpa: 3.2, status: 'Active', email: 'bob@edu.ac' },
  { id: 'STU-003', name: 'Clara Davis', course: 'Engineering', year: 1, att: 65, gpa: 2.7, status: 'Warning', email: 'clara@edu.ac' },
  { id: 'STU-004', name: 'David Martinez', course: 'English', year: 4, att: 95, gpa: 3.9, status: 'Active', email: 'david@edu.ac' },
  { id: 'STU-005', name: 'Eva Brown', course: 'Physics', year: 2, att: 88, gpa: 3.5, status: 'Active', email: 'eva@edu.ac' },
  { id: 'STU-006', name: 'Frank Lee', course: 'Computer Science', year: 3, att: 55, gpa: 2.1, status: 'At Risk', email: 'frank@edu.ac' },
  { id: 'STU-007', name: 'Grace Wilson', course: 'Mathematics', year: 1, att: 91, gpa: 3.7, status: 'Active', email: 'grace@edu.ac' },
  { id: 'STU-008', name: 'Henry Chen', course: 'Computer Science', year: 2, att: 84, gpa: 3.3, status: 'Active', email: 'henry@edu.ac' },
  { id: 'STU-009', name: 'Isabella Roy', course: 'Biology', year: 3, att: 97, gpa: 3.95, status: 'Active', email: 'isabella@edu.ac' },
];

export const TEACHERS = [
  { id: 'TCH-001', name: 'Dr. Sarah Collins', dept: 'Computer Science', courses: 4, students: 220, exp: '12 yrs', status: 'Active' },
  { id: 'TCH-002', name: 'Prof. Ravi Kumar', dept: 'Mathematics', courses: 3, students: 185, exp: '8 yrs', status: 'Active' },
  { id: 'TCH-003', name: 'Ms. Laura Barnes', dept: 'English', courses: 2, students: 90, exp: '5 yrs', status: 'Active' },
  { id: 'TCH-004', name: 'Dr. James Wright', dept: 'Physics', courses: 3, students: 160, exp: '15 yrs', status: 'On Leave' },
  { id: 'TCH-005', name: 'Prof. Aisha Mohammed', dept: 'Engineering', courses: 4, students: 210, exp: '10 yrs', status: 'Active' },
];

export const GRADE_DATA = [
  { name: 'Alice Johnson', quiz: 45, mid: 42, final: 88, total: 87 },
  { name: 'Bob Williams', quiz: 38, mid: 35, final: 72, total: 71 },
  { name: 'Clara Davis', quiz: 30, mid: 28, final: 58, total: 59 },
  { name: 'David Martinez', quiz: 48, mid: 47, final: 95, total: 93 },
  { name: 'Eva Brown', quiz: 42, mid: 40, final: 82, total: 81 },
  { name: 'Frank Lee', quiz: 25, mid: 22, final: 48, total: 46 },
];

export const MY_SUBJECTS = [
  { name: 'Data Structures', score: 88, letter: 'A', color: 'var(--emerald)' },
  { name: 'Calculus II', score: 74, letter: 'B', color: 'var(--primary)' },
  { name: 'Technical Writing', score: 91, letter: 'A+', color: 'var(--violet)' },
  { name: 'Physics I', score: 65, letter: 'C+', color: 'var(--amber)' },
  { name: 'Computer Networks', score: 82, letter: 'B+', color: 'var(--accent)' },
];

export const COURSES = [
  { code: 'CS101', name: 'Computing Fundamentals', students: 58, room: 'LH-201', time: 'Mon/Wed 09:00', progress: 65, color: 'var(--primary)' },
  { code: 'CS201', name: 'Data Structures', students: 45, room: 'LH-305', time: 'Tue/Thu 11:00', progress: 55, color: 'var(--accent)' },
  { code: 'CS301', name: 'Algorithm Design', students: 38, room: 'LH-108', time: 'MWF 14:00', progress: 40, color: 'var(--violet)' },
  { code: 'CS401', name: 'Machine Learning', students: 32, room: 'LAB-A2', time: 'Mon/Fri 10:00', progress: 30, color: 'var(--emerald)' },
];

export const SCHEDULE_SLOTS = [
  {
    time: '08:00–09:30',
    mon: { sub: 'CS101', room: 'LH-201', color: 'var(--primary)', bg: 'var(--primary-bg)' },
    tue: null,
    wed: { sub: 'CS101', room: 'LH-201', color: 'var(--primary)', bg: 'var(--primary-bg)' },
    thu: null,
    fri: null,
  },
  {
    time: '09:45–11:15',
    mon: null,
    tue: { sub: 'MATH201', room: 'LH-105', color: 'var(--emerald)', bg: 'var(--emerald-bg)' },
    wed: null,
    thu: { sub: 'MATH201', room: 'LH-105', color: 'var(--emerald)', bg: 'var(--emerald-bg)' },
    fri: null,
  },
  {
    time: '11:30–13:00',
    mon: { sub: 'CS201', room: 'LH-305', color: 'var(--accent)', bg: 'var(--accent-bg)' },
    tue: null,
    wed: { sub: 'CS201', room: 'LH-305', color: 'var(--accent)', bg: 'var(--accent-bg)' },
    thu: null,
    fri: { sub: 'CS201', room: 'LH-305', color: 'var(--accent)', bg: 'var(--accent-bg)' },
  },
  {
    time: '14:00–15:30',
    mon: null,
    tue: { sub: 'PHY101', room: 'SCI-A1', color: 'var(--amber)', bg: 'var(--amber-bg)' },
    wed: null,
    thu: { sub: 'PHY101', room: 'SCI-A1', color: 'var(--amber)', bg: 'var(--amber-bg)' },
    fri: null,
  },
  {
    time: '15:45–17:15',
    mon: { sub: 'CS301', room: 'LH-108', color: 'var(--violet)', bg: 'var(--violet-bg)' },
    tue: null,
    wed: { sub: 'CS301', room: 'LH-108', color: 'var(--violet)', bg: 'var(--violet-bg)' },
    thu: null,
    fri: { sub: 'CS301', room: 'LH-108', color: 'var(--violet)', bg: 'var(--violet-bg)' },
  },
];

export const DEPT_ENROLLMENT = [
  { dept: 'CS', enrolled: 680, cap: 750 },
  { dept: 'MATH', enrolled: 420, cap: 500 },
  { dept: 'ENG', enrolled: 550, cap: 600 },
  { dept: 'PHY', enrolled: 310, cap: 400 },
  { dept: 'BIO', enrolled: 290, cap: 350 },
  { dept: 'CHEM', enrolled: 250, cap: 300 },
];

export const DEPT_ATTENDANCE = [
  { dept: 'Computer Science', total: 680, present: 612, pct: 90 },
  { dept: 'Mathematics', total: 420, present: 361, pct: 86 },
  { dept: 'Engineering', total: 550, present: 490, pct: 89 },
  { dept: 'Physics', total: 310, present: 264, pct: 85 },
  { dept: 'Biology', total: 290, present: 232, pct: 80 },
];

export const ACTIVITIES = [
  { icon: '👤', bg: 'var(--primary-bg)', text: 'New student registered: Marcus Thompson (CS Year 1)', time: '2 min ago' },
  { icon: '📝', bg: 'var(--emerald-bg)', text: 'Grades submitted for CS101 by Prof. Okafor', time: '18 min ago' },
  { icon: '⚠️', bg: 'var(--amber-bg)', text: 'Low attendance alert: Clara Davis (65%) — below threshold', time: '1 hr ago' },
  { icon: '📋', bg: 'var(--violet-bg)', text: 'Attendance marked for MATH201 — 42 of 45 present', time: '2 hr ago' },
  { icon: '✅', bg: 'var(--emerald-bg)', text: 'Spring 2026 timetable approved by administration', time: '5 hr ago' },
  { icon: '🏆', bg: 'var(--amber-bg)', text: 'Isabella Roy ranked #1 in Biology department this term', time: '1 day ago' },
];

export const NOTIFICATIONS = [
  { type: 'error', msg: 'URGENT: 5 students below minimum attendance (75%) — action required', time: '10 min ago' },
  { type: 'warning', msg: 'Mid-term examinations scheduled for March 10–17, 2026', time: '1 hr ago' },
  { type: 'info', msg: 'New academic calendar for Fall 2026 is ready for review', time: '3 hr ago' },
  { type: 'success', msg: 'System backup completed — all data secured (99.9% uptime)', time: '5 hr ago' },
  { type: 'info', msg: 'Library database updated with 240 new digital resources', time: '1 day ago' },
  { type: 'warning', msg: 'Faculty workload report due by February 28, 2026', time: '2 days ago' },
];

export const MESSAGES = [
  { from: 'Dr. Sarah Collins', subject: 'Re: Mid-term exam schedule confirmation', time: '2h ago', read: false, avatar: 'SC' },
  { from: 'Prof. Ravi Kumar', subject: 'Curriculum update request for MATH301', time: '1d ago', read: true, avatar: 'RK' },
  { from: 'Admin Office', subject: 'Faculty meeting — Thursday 3:00 PM', time: '2d ago', read: true, avatar: 'AO' },
  { from: 'Library Services', subject: 'New resource requests approved', time: '3d ago', read: true, avatar: 'LS' },
];

export const MARK_ATT_STUDENTS = [
  'Alice Johnson', 'Bob Williams', 'Clara Davis', 'David Martinez',
  'Eva Brown', 'Frank Lee', 'Grace Wilson', 'Henry Chen',
];

export const FEB_ATTENDANCE = [
  'W','W','P','P','P','P','W',
  'W','P','P','P','A','P','W',
  'W','P','P','L','P','P','W',
  'W','A','P','P','P','P','W',
  'W','F','F','F','F',
];

export const letterGrade = (t) => {
  if (t >= 90) return 'A+';
  if (t >= 85) return 'A';
  if (t >= 80) return 'B+';
  if (t >= 75) return 'B';
  if (t >= 70) return 'C+';
  if (t >= 65) return 'C';
  return 'D';
};

export const gradeColor = (t) => {
  if (t >= 80) return 'var(--emerald)';
  if (t >= 65) return 'var(--amber)';
  return 'var(--rose)';
};
