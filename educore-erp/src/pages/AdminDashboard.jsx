import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { StatCard, ActivityItem, ProgressBar } from '../components/UI';
import { ACTIVITIES, DEPT_ENROLLMENT, DEPT_ATTENDANCE } from '../data/mockData';
import { useApp } from '../context/AppContext';

const weeklyData = [
  { day: 'Mon', att: 91, grades: 78 },
  { day: 'Tue', att: 85, grades: 82 },
  { day: 'Wed', att: 89, grades: 80 },
  { day: 'Thu', att: 87, grades: 85 },
  { day: 'Fri', att: 83, grades: 76 },
];

const pendingActions = [
  { icon: '⚠️', bg: 'var(--rose-bg)', text: '5 students below minimum attendance threshold', urgency: 'Urgent', badge: 'badge-rose' },
  { icon: '📝', bg: 'var(--amber-bg)', text: 'Grade sheets pending approval for 3 departments', urgency: 'Pending', badge: 'badge-amber' },
  { icon: '👤', bg: 'var(--primary-bg)', text: '12 new teacher registrations awaiting review', urgency: 'Review', badge: 'badge-primary' },
  { icon: '📅', bg: 'var(--violet-bg)', text: 'Fall 2026 timetable draft ready for approval', urgency: 'Draft', badge: 'badge-violet' },
  { icon: '📊', bg: 'var(--emerald-bg)', text: 'Q1 institutional report due February 28', urgency: 'Due Soon', badge: 'badge-amber' },
];

export default function AdminDashboard() {
  const { toast } = useApp();
  const [stats, setStats] = React.useState(null);
  
  React.useEffect(() => {
    fetch('/api/dashboard/stats').then(r => r.json()).then(data => setStats(data)).catch(e => console.error(e));
  }, []);

  return (
    <div className="page-enter">
      {/* Stats */}
      <div className="stats-grid">
        <StatCard icon="🎓" value={stats ? stats.totalStudents : "..."} label="Total Students" change="Updated live" changeType="up" color="primary" />
        <StatCard icon="👩‍🏫" value={stats ? stats.totalTeachers : "..."} label="Faculty Members" change="Updated live" changeType="up" color="emerald" />
        <StatCard icon="📚" value={stats ? stats.totalCourses : "..."} label="Active Courses" change="Updated live" changeType="neutral" color="amber" />
        <StatCard icon="📋" value={stats ? `${stats.avgAttendance}%` : "..."} label="Avg. Attendance" change="Live sync" changeType="up" color="accent" />
        <StatCard icon="🏆" value={stats ? stats.avgGpa : "..."} label="Avg. GPA" change="Live sync" changeType="up" color="violet" />
      </div>

      <div className="grid-2">
        {/* Enrollment Chart */}
        <div className="card">
          <div className="card-title">
            Department Enrollment
            <span style={{ fontSize: 12, color: 'var(--text3)', fontFamily: 'var(--font-body)', fontWeight: 400 }}>Spring 2026</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={DEPT_ENROLLMENT} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="dept" tick={{ fontSize: 11, fill: 'var(--text3)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text3)' }} axisLine={false} tickLine={false} width={40} />
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 12 }} />
              <Bar dataKey="cap" fill="var(--surface3)" radius={[4,4,0,0]} name="Capacity" />
              <Bar dataKey="enrolled" fill="var(--primary)" radius={[4,4,0,0]} name="Enrolled" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Trend */}
        <div className="card">
          <div className="card-title">
            Weekly Trends
            <span style={{ fontSize: 12, color: 'var(--text3)', fontFamily: 'var(--font-body)', fontWeight: 400 }}>This week</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'var(--text3)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text3)' }} axisLine={false} tickLine={false} width={35} domain={[70, 100]} />
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 12 }} />
              <Line type="monotone" dataKey="att" stroke="var(--primary)" strokeWidth={2.5} dot={{ fill: 'var(--primary)', r: 4 }} name="Attendance %" />
              <Line type="monotone" dataKey="grades" stroke="var(--accent)" strokeWidth={2.5} dot={{ fill: 'var(--accent)', r: 4 }} name="Avg Grade" strokeDasharray="5 3" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid-2 mt-16">
        {/* Pending Actions */}
        <div className="card">
          <div className="card-title">
            Pending Actions
            <span className="badge badge-rose">5 urgent</span>
          </div>
          {pendingActions.map((a, i) => (
            <div key={i} className="activity-item" style={{ cursor: 'pointer' }} onClick={() => toast(`Opened: ${a.text.slice(0,40)}...`, 'info')}>
              <div className="activity-dot" style={{ background: a.bg, fontSize: 15 }}>{a.icon}</div>
              <div className="activity-content">
                <div className="activity-text">{a.text}</div>
              </div>
              <span className={`badge ${a.badge}`}>{a.urgency}</span>
            </div>
          ))}
        </div>

        {/* Activity Feed */}
        <div className="card">
          <div className="card-title">Recent Activity</div>
          {ACTIVITIES.map((a, i) => (
            <ActivityItem key={i} {...a} />
          ))}
        </div>
      </div>

      {/* Dept Attendance */}
      <div className="card mt-16">
        <div className="card-title">Department Attendance Overview</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Department</th>
                <th>Students</th>
                <th>Present Today</th>
                <th>Attendance %</th>
                <th>Trend</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {DEPT_ATTENDANCE.map((d, i) => {
                const color = d.pct >= 85 ? 'var(--emerald)' : d.pct >= 75 ? 'var(--amber)' : 'var(--rose)';
                const badge = d.pct >= 85 ? 'badge-emerald' : d.pct >= 75 ? 'badge-amber' : 'badge-rose';
                const label = d.pct >= 85 ? 'Good' : d.pct >= 75 ? 'Watch' : 'Critical';
                return (
                  <tr key={i}>
                    <td><strong style={{ color: 'var(--text)' }}>{d.dept}</strong></td>
                    <td>{d.total}</td>
                    <td>{d.present}</td>
                    <td>
                      <div className="flex-center gap-8">
                        <span style={{ color, fontWeight: 700, fontSize: 13.5, minWidth: 38 }}>{d.pct}%</span>
                        <ProgressBar value={d.pct} color={color} />
                      </div>
                    </td>
                    <td style={{ color: 'var(--emerald)', fontWeight: 600 }}>↑ +1.2%</td>
                    <td><span className={`badge ${badge}`}>{label}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* System Health */}
      <div className="card mt-16">
        <div className="card-title">System Health</div>
        <div className="grid-3">
          {[
            { label: 'Database Server', val: 99, color: 'var(--emerald)' },
            { label: 'API Services', val: 100, color: 'var(--emerald)' },
            { label: 'Storage Capacity', val: 67, color: 'var(--amber)' },
            { label: 'Email Gateway', val: 95, color: 'var(--primary)' },
            { label: 'Backup Service', val: 100, color: 'var(--emerald)' },
            { label: 'Auth Module', val: 100, color: 'var(--emerald)' },
          ].map(s => (
            <div key={s.label}>
              <div className="flex-between mb-4" style={{ marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: 'var(--text2)' }}>{s.label}</span>
                <span style={{ color: s.color, fontWeight: 700, fontSize: 13 }}>{s.val}%</span>
              </div>
              <ProgressBar value={s.val} color={s.color} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
