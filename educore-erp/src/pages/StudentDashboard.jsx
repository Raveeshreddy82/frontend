import React from 'react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { StatCard, Donut, AttCalendar, ProgressBar } from '../components/UI';
import { MY_SUBJECTS, FEB_ATTENDANCE, letterGrade, gradeColor } from '../data/mockData';
import { useApp } from '../context/AppContext';

const radarData = [
  { subject: 'Data Struct.', A: 88 },
  { subject: 'Calculus', A: 74 },
  { subject: 'Writing', A: 91 },
  { subject: 'Physics', A: 65 },
  { subject: 'Networks', A: 82 },
];

const upcoming = [
  { date: 'Feb 26', event: 'Data Structures Assignment 4 due', type: 'assignment', color: 'var(--rose)' },
  { date: 'Feb 27', event: 'Calculus II Tutorial — Room 105', type: 'class', color: 'var(--primary)' },
  { date: 'Mar 1', event: 'Physics Lab Report submission', type: 'assignment', color: 'var(--amber)' },
  { date: 'Mar 10', event: 'Mid-term Examinations begin', type: 'exam', color: 'var(--violet)' },
];

export default function StudentDashboard() {
  const { setPage } = useApp();
  const gpa = 3.7;

  return (
    <div className="page-enter">
      {/* Welcome Banner */}
      <div className="card mt-0" style={{
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 60%, #3a9abf 100%)',
        border: 'none', color: 'white', marginBottom: 20
      }}>
        <div className="flex-between flex-wrap gap-16">
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 6 }}>
              Good morning, Aanya! ☀️
            </div>
            <div style={{ opacity: 0.88, fontSize: 14 }}>
              You have 3 classes today · 1 assignment due this week · Mid-terms in 2 weeks
            </div>
            <div style={{ marginTop: 14, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 600 }}>STU-2024-0142</span>
              <span style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 600 }}>CS Year 2</span>
              <span style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 600 }}>Spring 2026</span>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 700, lineHeight: 1 }}>{gpa}</div>
            <div style={{ opacity: 0.8, fontSize: 12, letterSpacing: 1, textTransform: 'uppercase', marginTop: 4 }}>Current GPA</div>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard icon="✅" value="87%" label="Attendance Rate" change="13% above minimum" changeType="up" color="emerald" />
        <StatCard icon="📚" value="5" label="Enrolled Courses" change="Spring 2026" changeType="neutral" color="primary" />
        <StatCard icon="📝" value="1" label="Due This Week" change="Data Structures A4" changeType="down" color="rose" />
        <StatCard icon="🏆" value="Top 20%" label="Class Ranking" change="Improved from 30%" changeType="up" color="amber" />
      </div>

      <div className="grid-2">
        {/* Grade Overview */}
        <div className="card">
          <div className="card-title">
            Academic Performance
            <button className="btn btn-ghost btn-xs" onClick={() => setPage('my-grades')}>Details</button>
          </div>
          {MY_SUBJECTS.map(s => (
            <div key={s.name} className="grade-row">
              <div className="grade-subject">{s.name}</div>
              <div className="grade-bar-wrap">
                <div className="progress-bar">
                  <div className="grade-fill progress-fill" style={{ width: `${s.score}%`, background: s.color }} />
                </div>
              </div>
              <div className="grade-score" style={{ color: s.color, fontSize: 16 }}>{s.score}</div>
              <div className="grade-letter" style={{ background: `color-mix(in srgb, ${s.color} 12%, transparent)`, color: s.color }}>{s.letter}</div>
            </div>
          ))}
        </div>

        {/* Attendance + Radar */}
        <div className="card">
          <div className="card-title">February Attendance</div>
          <div className="flex-center gap-20" style={{ marginBottom: 12 }}>
            <Donut pct={87} color="var(--emerald)" size={110} />
            <div>
              <div className="flex-center gap-8" style={{ marginBottom: 8 }}>
                <span className="att-cell att-present" style={{ width: 14, height: 14, borderRadius: 4 }}></span>
                <span style={{ fontSize: 13 }}>Present: <strong>19</strong></span>
              </div>
              <div className="flex-center gap-8" style={{ marginBottom: 8 }}>
                <span className="att-cell att-absent" style={{ width: 14, height: 14, borderRadius: 4 }}></span>
                <span style={{ fontSize: 13 }}>Absent: <strong>2</strong></span>
              </div>
              <div className="flex-center gap-8">
                <span className="att-cell att-late" style={{ width: 14, height: 14, borderRadius: 4 }}></span>
                <span style={{ fontSize: 13 }}>Late: <strong>1</strong></span>
              </div>
            </div>
          </div>
          <AttCalendar data={FEB_ATTENDANCE} />
        </div>
      </div>

      <div className="grid-2 mt-16">
        {/* Skills Radar */}
        <div className="card">
          <div className="card-title">Performance Radar</div>
          <ResponsiveContainer width="100%" height={210}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="var(--border)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: 'var(--text2)' }} />
              <Radar name="Score" dataKey="A" stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Upcoming Events */}
        <div className="card">
          <div className="card-title">Upcoming Events</div>
          {upcoming.map((u, i) => (
            <div key={i} className="activity-item">
              <div style={{ width: 46, textAlign: 'center', flexShrink: 0 }}>
                <div style={{ fontSize: 10, color: u.color, fontWeight: 700, letterSpacing: 0.5 }}>{u.date.split(' ')[0].toUpperCase()}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: u.color, lineHeight: 1.1 }}>{u.date.split(' ')[1]}</div>
              </div>
              <div className="activity-content">
                <div className="activity-text">{u.event}</div>
                <div className="activity-time capitalize">{u.type}</div>
              </div>
              <span className="badge" style={{ background: `color-mix(in srgb, ${u.color} 12%, transparent)`, color: u.color }}>{u.type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
