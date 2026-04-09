import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { StatCard, ProgressBar, Donut } from '../components/UI';
import { useApp } from '../context/AppContext';

const classAtt = [
  { cls: 'CS101', pct: 91 },
  { cls: 'CS201', pct: 84 },
  { cls: 'CS301', pct: 78 },
  { cls: 'CS401', pct: 88 },
];

const recentSubmissions = [
  { student: 'Alice Johnson', course: 'CS201', task: 'Assignment 3', grade: 'A', submitted: '2h ago' },
  { student: 'Bob Williams', course: 'CS101', task: 'Quiz 4', grade: 'B+', submitted: '5h ago' },
  { student: 'Eva Brown', course: 'CS301', task: 'Mid-term', grade: 'A-', submitted: '1d ago' },
  { student: 'Grace Wilson', course: 'CS401', task: 'Lab Report 2', grade: 'B', submitted: '1d ago' },
  { student: 'Henry Chen', course: 'CS201', task: 'Assignment 3', grade: 'B+', submitted: '2d ago' },
];

const upcomingClasses = [
  { time: '09:00 AM', course: 'CS101 – Computing Fundamentals', room: 'LH-201', students: 58, color: 'var(--primary)' },
  { time: '11:00 AM', course: 'CS201 – Data Structures', room: 'LH-305', students: 45, color: 'var(--accent)' },
  { time: '02:00 PM', course: 'CS301 – Algorithm Design', room: 'LH-108', students: 38, color: 'var(--violet)' },
];

export default function TeacherDashboard() {
  const { setPage, toast } = useApp();
  const [courses, setCourses] = useState([]);
  
  useEffect(() => {
    fetch('/api/courses').then(r => r.json()).then(data => setCourses(data)).catch(e => console.error(e));
  }, []);

  return (
    <div className="page-enter">
      <div className="stats-grid">
        <StatCard icon="📖" value="4" label="Active Courses" change="This semester" changeType="neutral" color="primary" />
        <StatCard icon="👥" value="173" label="Total Students" change="3 new enrolled" changeType="up" color="emerald" />
        <StatCard icon="📋" value="85.5%" label="Avg. Attendance" change="1.2% this week" changeType="up" color="amber" />
        <StatCard icon="📝" value="28" label="Pending Grades" change="Due this week" changeType="down" color="rose" />
      </div>

      <div className="grid-2">
        {/* Today's Classes */}
        <div className="card">
          <div className="card-title">Today's Classes — Tuesday</div>
          {upcomingClasses.map((c, i) => (
            <div key={i} className="activity-item">
              <div style={{ width: 42, height: 42, borderRadius: 10, background: `color-mix(in srgb, ${c.color} 12%, transparent)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>📖</div>
              <div className="activity-content">
                <div className="activity-text" style={{ fontWeight: 600 }}>{c.course}</div>
                <div className="activity-time">{c.time} · {c.room} · {c.students} students</div>
              </div>
              <button className="btn btn-ghost btn-xs" onClick={() => setPage('attendance')}>Mark</button>
            </div>
          ))}
        </div>

        {/* Attendance by Class */}
        <div className="card">
          <div className="card-title">Class Attendance Rates</div>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={classAtt} layout="vertical" barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
              <XAxis type="number" domain={[0,100]} tick={{ fontSize: 11, fill: 'var(--text3)' }} axisLine={false} tickLine={false} unit="%" />
              <YAxis type="category" dataKey="cls" tick={{ fontSize: 12, fill: 'var(--text2)', fontWeight: 600 }} axisLine={false} tickLine={false} width={42} />
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 12 }} formatter={v => `${v}%`} />
              <Bar dataKey="pct" fill="var(--primary)" radius={[0,6,6,0]} name="Attendance" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid-2 mt-16">
        {/* My Courses */}
        <div className="card">
          <div className="card-title">My Courses</div>
          {courses.map(c => (
            <div key={c.code} className="activity-item" style={{ cursor: 'pointer', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
              <div className="flex-between" style={{ width: '100%' }}>
                <div className="flex-center gap-8">
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, color: c.color }}>{c.code}</span>
                  <span style={{ fontSize: 13.5, fontWeight: 500 }}>{c.name}</span>
                </div>
                <span className="badge badge-neutral">{c.students} students</span>
              </div>
              <div style={{ width: '100%' }}>
                <div className="flex-between" style={{ marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: 'var(--text3)' }}>{c.time} · Room {c.room}</span>
                  <span style={{ fontSize: 11, color: 'var(--text3)' }}>{c.progress}% complete</span>
                </div>
                <ProgressBar value={c.progress} color={c.color} />
              </div>
            </div>
          ))}
        </div>

        {/* Recent Submissions */}
        <div className="card">
          <div className="card-title">
            Recent Submissions
            <button className="btn btn-ghost btn-xs" onClick={() => setPage('grades')}>View All</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Student</th><th>Task</th><th>Grade</th><th>When</th></tr></thead>
              <tbody>
                {recentSubmissions.map((s, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 500, color: 'var(--text)' }}>{s.student}</td>
                    <td>
                      <span style={{ fontSize: 12, color: 'var(--text3)' }}>{s.course}</span>
                      <div style={{ fontSize: 13 }}>{s.task}</div>
                    </td>
                    <td>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--primary)' }}>{s.grade}</span>
                    </td>
                    <td style={{ fontSize: 12 }}>{s.submitted}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card mt-16">
        <div className="card-title">Quick Actions</div>
        <div className="flex-center flex-wrap gap-8">
          {[
            { label: '📋 Mark Attendance', page: 'attendance' },
            { label: '📝 Enter Grades', page: 'grades' },
            { label: '📅 View Schedule', page: 'schedule' },
            { label: '💬 Send Message', page: 'messages' },
          ].map(a => (
            <button key={a.label} className="btn btn-ghost" onClick={() => setPage(a.page)}>{a.label}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
