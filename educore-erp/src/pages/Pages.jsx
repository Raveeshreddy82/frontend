import React, { useState, useEffect } from 'react';
import { AttCalendar, ProgressBar, SectionHeader, Badge, Modal } from '../components/UI';
import { GRADE_DATA, SCHEDULE_SLOTS, NOTIFICATIONS, MESSAGES,
         MY_SUBJECTS, FEB_ATTENDANCE, MARK_ATT_STUDENTS, DEPT_ATTENDANCE,
         letterGrade, gradeColor } from '../data/mockData';
import { useApp } from '../context/AppContext';

// ──────────────────────────────────────────────────────────────
//  STUDENTS PAGE
// ──────────────────────────────────────────────────────────────
export function StudentsPage() {
  const { toast } = useApp();
  const [tab, setTab] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/students').then(r => r.json()).then(data => { setStudents(data); setLoading(false); }).catch(e => { setLoading(false); toast('Failed to fetch students', 'error'); });
  }, []);

  const filtered = students.filter(s =>
    (s.name && s.name.toLowerCase().includes(search.toLowerCase())) ||
    (s.course && s.course.toLowerCase().includes(search.toLowerCase()))
  );

  const statusBadge = { Active: 'badge-emerald', Warning: 'badge-amber', 'At Risk': 'badge-rose' };

  return (
    <div className="page-enter">
      <SectionHeader
        title="Student Directory"
        subtitle={loading ? "Loading..." : `${students.length} students enrolled this semester`}
        actions={<button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Add Student</button>}
      />

      <div className="card">
        <div className="flex-between" style={{ marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
          <div className="tabs">
            {[{id:'all',label:'All Students'},{id:'active',label:'Active'},{id:'atrisk',label:'At Risk'}].map(t => (
              <button key={t.id} className={`tab-btn ${tab===t.id?'active':''}`} onClick={() => setTab(t.id)}>{t.label}</button>
            ))}
          </div>
          <input className="form-input" placeholder="Search students…" style={{ width: 200 }} value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        <div className="table-wrap">
          {loading ? (
             <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text3)' }}>
               <div className="spinner" style={{ margin: '0 auto 16px' }}></div>
               Loading student data...
             </div>
          ) : students.length === 0 ? (
             <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text3)' }}>
               <div style={{ fontSize: 40, marginBottom: 16 }}>📭</div>
               No students found. Add your first student to get started!
             </div>
          ) : (
            <table>
              <thead><tr><th>Student</th><th>ID</th><th>Course</th><th>Year</th><th>Attendance</th><th>GPA</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s.id}>
                    <td><strong style={{ color: 'var(--text)' }}>{s.name}</strong><div style={{ fontSize: 11, color: 'var(--text3)' }}>{s.email}</div></td>
                    <td><code style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text3)' }}>{s.id}</code></td>
                    <td>{s.course}</td>
                    <td>Year {s.yearLevel || s.year}</td>
                    <td><span style={{ color: s.attendance < 75 ? 'var(--rose)' : 'var(--emerald)', fontWeight: 700 }}>{s.attendance}%</span></td>
                    <td><span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--primary)' }}>{s.gpa}</span></td>
                    <td><span className={`badge ${statusBadge[s.status] || 'badge-neutral'}`}>{s.status}</span></td>
                    <td>
                      <div className="flex-center gap-4">
                        <button className="btn btn-ghost btn-xs" onClick={() => toast(`Viewing ${s.name}`, 'info')}>View</button>
                        <button className="btn btn-ghost btn-xs" onClick={() => toast(`Editing ${s.name}`, 'info')}>Edit</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <Modal open={showModal} title="Add New Student" onClose={() => setShowModal(false)}>
        <div className="form-row">
          <div className="form-group"><label className="form-label">First Name</label><input className="form-input" placeholder="First name" /></div>
          <div className="form-group"><label className="form-label">Last Name</label><input className="form-input" placeholder="Last name" /></div>
        </div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" placeholder="student@edu.ac" /></div>
          <div className="form-group"><label className="form-label">Phone</label><input className="form-input" placeholder="+1 234 567 8900" /></div>
        </div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Department</label>
            <select className="form-select"><option>Computer Science</option><option>Mathematics</option><option>Engineering</option><option>Physics</option></select>
          </div>
          <div className="form-group"><label className="form-label">Year</label>
            <select className="form-select"><option>Year 1</option><option>Year 2</option><option>Year 3</option><option>Year 4</option></select>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Date of Birth</label><input className="form-input" type="date" /></div>
          <div className="form-group"><label className="form-label">Gender</label><select className="form-select"><option>Male</option><option>Female</option><option>Other</option></select></div>
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
          <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
          <button className="btn btn-primary" onClick={() => { setShowModal(false); toast('Student added successfully!'); }}>Save Student</button>
        </div>
      </Modal>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
//  TEACHERS PAGE
// ──────────────────────────────────────────────────────────────
export function TeachersPage() {
  const { toast } = useApp();
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/teachers').then(r => r.json()).then(data => { setTeachers(data); setLoading(false); }).catch(e => { setLoading(false); toast('Failed to fetch teachers', 'error'); });
  }, []);

  return (
    <div className="page-enter">
      <SectionHeader title="Faculty Directory" subtitle={loading ? "Loading..." : `${teachers.length} faculty members`}
        actions={<button className="btn btn-primary" onClick={() => toast('Add Teacher form opened','info')}>+ Add Teacher</button>} />
      <div className="card">
        <div className="table-wrap">
          {loading ? (
             <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text3)' }}>
               <div className="spinner" style={{ margin: '0 auto 16px' }}></div>
               Loading faculty data...
             </div>
          ) : teachers.length === 0 ? (
             <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text3)' }}>
               <div style={{ fontSize: 40, marginBottom: 16 }}>📭</div>
               No faculty found.
             </div>
          ) : (
            <table>
              <thead><tr><th>Faculty</th><th>ID</th><th>Department</th><th>Courses</th><th>Students</th><th>Experience</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {teachers.map(t => (
                  <tr key={t.id}>
                    <td><strong style={{ color: 'var(--text)' }}>{t.name}</strong></td>
                    <td><code style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text3)' }}>{t.id}</code></td>
                    <td>{t.dept}</td>
                    <td>{t.courses}</td>
                    <td>{t.students}</td>
                    <td>{t.exp}</td>
                    <td><span className={`badge ${t.status==='Active'?'badge-emerald':'badge-amber'}`}>{t.status}</span></td>
                    <td>
                      <div className="flex-center gap-4">
                        <button className="btn btn-ghost btn-xs" onClick={() => toast(`Viewing ${t.name}`,'info')}>View</button>
                        <button className="btn btn-ghost btn-xs" onClick={() => toast(`Editing ${t.name}`,'info')}>Edit</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
//  ATTENDANCE PAGE
// ──────────────────────────────────────────────────────────────
export function AttendancePage() {
  const { toast } = useApp();
  const [attState, setAttState] = useState(() => Object.fromEntries(MARK_ATT_STUDENTS.map(n => [n, 'P'])));

  return (
    <div className="page-enter">
      <SectionHeader title="Attendance Management" subtitle="Mark and monitor class attendance" />
      <div className="grid-2">
        <div className="card">
          <div className="card-title">Mark Attendance</div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Select Class</label>
              <select className="form-select">
                <option>CS101 — Computing Fundamentals</option>
                <option>CS201 — Data Structures</option>
                <option>CS301 — Algorithm Design</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Date</label>
              <input className="form-input" type="date" defaultValue="2026-02-24" />
            </div>
          </div>

          <div style={{ marginTop: 8 }}>
            {MARK_ATT_STUDENTS.map(name => (
              <div key={name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: 13.5, fontWeight: 500 }}>{name}</span>
                <div style={{ display: 'flex', gap: 4 }}>
                  {[['P','Present','var(--emerald)'],['A','Absent','var(--rose)'],['L','Late','var(--amber)']].map(([val, label, col]) => (
                    <button key={val} onClick={() => setAttState(s => ({ ...s, [name]: val }))}
                      style={{
                        padding: '4px 10px', borderRadius: 6, border: '1px solid',
                        borderColor: attState[name] === val ? col : 'var(--border)',
                        background: attState[name] === val ? `color-mix(in srgb, ${col} 12%, transparent)` : 'transparent',
                        color: attState[name] === val ? col : 'var(--text3)',
                        fontSize: 11.5, fontWeight: 700, cursor: 'pointer', transition: 'all 0.15s',
                      }}>{val}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btn-primary" onClick={() => toast('Attendance saved for CS101 — Feb 24, 2026')}>Save Attendance</button>
          </div>
        </div>

        <div>
          <div className="card">
            <div className="card-title">Overview — February 2026</div>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
              {[['Present','90%','var(--emerald)'],['Absent','7%','var(--rose)'],['Late','3%','var(--amber)']].map(([l,v,c]) => (
                <div key={l} style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: c }}>{v}</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)' }}>{l}</div>
                </div>
              ))}
            </div>
            <div className="mt-16">
              <AttCalendar data={FEB_ATTENDANCE} />
            </div>
          </div>

          <div className="card mt-16">
            <div className="card-title">Department Breakdown</div>
            {DEPT_ATTENDANCE.map(d => {
              const col = d.pct >= 85 ? 'var(--emerald)' : d.pct >= 75 ? 'var(--amber)' : 'var(--rose)';
              return (
                <div key={d.dept} style={{ marginBottom: 12 }}>
                  <div className="flex-between" style={{ marginBottom: 5 }}>
                    <span style={{ fontSize: 13 }}>{d.dept}</span>
                    <span style={{ color: col, fontWeight: 700, fontSize: 13 }}>{d.pct}%</span>
                  </div>
                  <ProgressBar value={d.pct} color={col} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
//  GRADES PAGE
// ──────────────────────────────────────────────────────────────
export function GradesPage() {
  const { toast } = useApp();
  const [grades, setGrades] = useState(GRADE_DATA);

  const updateGrade = (name, field, value) => {
    setGrades(prev => prev.map(g => g.name === name ? { ...g, [field]: Number(value), total: Math.round((Number(value)*0.2 + g.mid*0.3 + g.final*0.5)) } : g));
  };

  const dist = [
    { label: 'A (90–100)', count: grades.filter(g => g.total >= 90).length, color: 'var(--emerald)' },
    { label: 'B (75–89)', count: grades.filter(g => g.total >= 75 && g.total < 90).length, color: 'var(--primary)' },
    { label: 'C (60–74)', count: grades.filter(g => g.total >= 60 && g.total < 75).length, color: 'var(--amber)' },
    { label: 'D (below 60)', count: grades.filter(g => g.total < 60).length, color: 'var(--rose)' },
  ];

  return (
    <div className="page-enter">
      <SectionHeader title="Grade Management" subtitle="CS101 — Computing Fundamentals · Spring 2026" />
      <div className="grid-6-4">
        <div className="card">
          <div className="card-title">
            Grade Entry
            <button className="btn btn-primary btn-sm" onClick={() => toast('Grades saved and published!')}>Save Grades</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Student</th><th>Quiz (50)</th><th>Mid-term (50)</th><th>Final (100)</th><th>Total</th><th>Grade</th></tr></thead>
              <tbody>
                {grades.map(g => (
                  <tr key={g.name}>
                    <td style={{ fontWeight: 500, color: 'var(--text)' }}>{g.name}</td>
                    <td>
                      <input type="number" value={g.quiz} min={0} max={50}
                        onChange={e => updateGrade(g.name, 'quiz', e.target.value)}
                        style={{ width: 56, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', padding: '4px 6px', fontFamily: 'var(--font-mono)', fontSize: 12 }} />
                    </td>
                    <td>
                      <input type="number" value={g.mid} min={0} max={50}
                        onChange={e => updateGrade(g.name, 'mid', e.target.value)}
                        style={{ width: 56, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', padding: '4px 6px', fontFamily: 'var(--font-mono)', fontSize: 12 }} />
                    </td>
                    <td>
                      <input type="number" value={g.final} min={0} max={100}
                        onChange={e => updateGrade(g.name, 'final', e.target.value)}
                        style={{ width: 60, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', padding: '4px 6px', fontFamily: 'var(--font-mono)', fontSize: 12 }} />
                    </td>
                    <td style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: gradeColor(g.total) }}>{g.total}</td>
                    <td><span style={{ background: `color-mix(in srgb, ${gradeColor(g.total)} 12%, transparent)`, color: gradeColor(g.total), fontWeight: 800, fontSize: 11.5, padding: '3px 8px', borderRadius: 6 }}>{letterGrade(g.total)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <div className="card">
            <div className="card-title">Grade Distribution</div>
            {dist.map(d => (
              <div key={d.label} style={{ marginBottom: 14 }}>
                <div className="flex-between" style={{ marginBottom: 5 }}>
                  <span style={{ fontSize: 12.5, color: 'var(--text2)' }}>{d.label}</span>
                  <span style={{ color: d.color, fontWeight: 700, fontSize: 15 }}>{d.count}</span>
                </div>
                <ProgressBar value={(d.count / grades.length) * 100} color={d.color} />
              </div>
            ))}
            <div className="divider" />
            <div className="flex-between">
              <span style={{ fontSize: 13, color: 'var(--text2)' }}>Class Average</span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: 'var(--primary)' }}>
                {Math.round(grades.reduce((s,g) => s+g.total,0)/grades.length)}
              </span>
            </div>
          </div>

          <div className="card mt-16">
            <div className="card-title">Academic Summary</div>
            {MY_SUBJECTS.map(s => (
              <div key={s.name} className="grade-row">
                <div className="grade-subject" style={{ fontSize: 13 }}>{s.name}</div>
                <div style={{ flex: 2 }}>
                  <ProgressBar value={s.score} color={s.color} />
                </div>
                <div className="grade-score" style={{ color: s.color, fontSize: 15 }}>{s.score}</div>
                <div className="grade-letter" style={{ background: `color-mix(in srgb, ${s.color} 12%, transparent)`, color: s.color }}>{s.letter}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
//  SCHEDULE PAGE
// ──────────────────────────────────────────────────────────────
export function SchedulePage() {
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday'];
  const keys = ['mon','tue','wed','thu','fri'];
  return (
    <div className="page-enter">
      <SectionHeader title="Class Timetable" subtitle="Spring 2026 — Week of February 24" />
      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table className="schedule-tbl">
            <thead>
              <tr>
                <th style={{ width: 110 }}>Time</th>
                {days.map(d => <th key={d}>{d}</th>)}
              </tr>
            </thead>
            <tbody>
              {SCHEDULE_SLOTS.map((slot, i) => (
                <tr key={i}>
                  <td>{slot.time}</td>
                  {keys.map(k => (
                    <td key={k}>
                      {slot[k] ? (
                        <div className="schedule-chip" style={{ background: slot[k].bg, color: slot[k].color }}>
                          <div className="schedule-chip-name">{slot[k].sub}</div>
                          <div className="schedule-chip-room">{slot[k].room}</div>
                        </div>
                      ) : (
                        <div style={{ height: 44 }} />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid-3 mt-16">
        {[['Monday','3 classes'],['Tuesday','2 classes'],['Wednesday','3 classes'],['Thursday','2 classes'],['Friday','2 classes']].map(([d,c]) => (
          <div key={d} className="card" style={{ textAlign: 'center', padding: '16px 20px' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{d}</div>
            <div style={{ color: 'var(--text3)', fontSize: 13 }}>{c}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
//  REPORTS PAGE
// ──────────────────────────────────────────────────────────────
export function ReportsPage() {
  const { toast } = useApp();
  const reportTypes = [
    { icon: '📊', title: 'Academic Performance', desc: 'Grade distributions, GPA trends, subject-wise analysis', color: 'primary' },
    { icon: '📋', title: 'Attendance Reports', desc: 'Monthly/semester attendance by class, department, student', color: 'emerald' },
    { icon: '🏛️', title: 'Institutional Report', desc: 'Resource utilization, faculty workload, infrastructure', color: 'amber' },
    { icon: '👥', title: 'Student Analytics', desc: 'Enrolment trends, demographics, at-risk analysis', color: 'rose' },
    { icon: '👩‍🏫', title: 'Faculty Reports', desc: 'Teaching hours, course load, performance metrics', color: 'violet' },
    { icon: '📈', title: 'Financial Summary', desc: 'Fee collection, expenditure, resource budgeting', color: 'accent' },
  ];
  const colorMap = { primary: 'var(--primary)', emerald: 'var(--emerald)', amber: 'var(--amber)', rose: 'var(--rose)', violet: 'var(--violet)', accent: 'var(--accent)' };
  const bgMap = { primary: 'var(--primary-bg)', emerald: 'var(--emerald-bg)', amber: 'var(--amber-bg)', rose: 'var(--rose-bg)', violet: 'var(--violet-bg)', accent: 'var(--accent-bg)' };

  return (
    <div className="page-enter">
      <SectionHeader title="Reports & Analytics" subtitle="Generate, view, and export institutional reports" />
      <div className="grid-3">
        {reportTypes.map(r => (
          <div key={r.title} className="card" style={{ cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.transform='translateY(-2px)'}
            onMouseLeave={e => e.currentTarget.style.transform=''}
            onClick={() => toast(`Generating ${r.title}...`, 'info')}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: bgMap[r.color], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, marginBottom: 12 }}>{r.icon}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{r.title}</div>
            <div style={{ fontSize: 12.5, color: 'var(--text3)', lineHeight: 1.55, marginBottom: 14 }}>{r.desc}</div>
            <button className="btn btn-ghost btn-sm" style={{ width: '100%' }} onClick={e => { e.stopPropagation(); toast(`${r.title} report generated!`); }}>Generate Report</button>
          </div>
        ))}
      </div>

      <div className="card mt-24">
        <div className="card-title">Recent Reports</div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Report Name</th><th>Type</th><th>Generated</th><th>By</th><th>Action</th></tr></thead>
            <tbody>
              {[
                ['Spring 2026 Attendance Summary','Attendance','Feb 22, 2026','Admin','badge-primary'],
                ['Mid-term Grade Analysis','Academic','Feb 18, 2026','Dr. Collins','badge-emerald'],
                ['Faculty Workload Report','Institutional','Feb 15, 2026','Admin','badge-amber'],
                ['Student At-Risk Analysis','Student Analytics','Feb 12, 2026','Admin','badge-rose'],
                ['Resource Utilization Q1','Financial','Feb 10, 2026','Admin','badge-violet'],
              ].map(([name, type, date, by, badge]) => (
                <tr key={name}>
                  <td style={{ fontWeight: 500, color: 'var(--text)' }}>{name}</td>
                  <td><span className={`badge ${badge}`}>{type}</span></td>
                  <td>{date}</td>
                  <td>{by}</td>
                  <td>
                    <div className="flex-center gap-4">
                      <button className="btn btn-ghost btn-xs" onClick={() => toast('Report downloaded!', 'success')}>Download</button>
                      <button className="btn btn-ghost btn-xs" onClick={() => toast('Opening report…', 'info')}>View</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
//  SETTINGS PAGE
// ──────────────────────────────────────────────────────────────
export function SettingsPage() {
  const { toast } = useApp();
  return (
    <div className="page-enter">
      <SectionHeader title="ERP Settings" subtitle="Configure institution settings and user permissions" />
      <div className="grid-2">
        <div className="card">
          <div className="card-title">Institution Configuration</div>
          <div className="form-group" style={{ marginBottom: 12 }}><label className="form-label">Institution Name</label><input className="form-input" defaultValue="Springfield University" /></div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Academic Year</label><input className="form-input" defaultValue="2025–2026" /></div>
            <div className="form-group"><label className="form-label">Current Semester</label><select className="form-select"><option selected>Spring 2026</option><option>Fall 2025</option></select></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Grading System</label><select className="form-select"><option>Letter Grade (A–F)</option><option>Percentage</option><option>GPA 4.0</option></select></div>
            <div className="form-group"><label className="form-label">Min. Attendance %</label><input className="form-input" defaultValue="75" type="number" /></div>
          </div>
          <div className="form-group" style={{ marginBottom: 16 }}><label className="form-label">Institution Address</label><textarea className="form-textarea" defaultValue="123 University Avenue, Springfield, IL 62701" /></div>
          <button className="btn btn-primary" onClick={() => toast('Settings saved successfully!')}>Save Changes</button>
        </div>

        <div>
          <div className="card">
            <div className="card-title">User Role Management</div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Role</th><th>Users</th><th>Access Level</th><th>Status</th></tr></thead>
                <tbody>
                  {[
                    ['System Admin','5','Full Access','Active','badge-rose','badge-emerald'],
                    ['Teacher','184','Course Management','Active','badge-primary','badge-emerald'],
                    ['Student','2,847','View Only','Active','badge-amber','badge-emerald'],
                    ['Parent','1,243','Read Only','Active','badge-violet','badge-emerald'],
                  ].map(([r,u,a,s,ab,sb]) => (
                    <tr key={r}>
                      <td style={{ fontWeight: 500, color: 'var(--text)' }}>{r}</td>
                      <td>{u}</td>
                      <td><span className={`badge ${ab}`}>{a}</span></td>
                      <td><span className={`badge ${sb}`}>{s}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button className="btn btn-ghost btn-sm mt-12" onClick={() => toast('User management panel opened','info')}>Manage Users</button>
          </div>

          <div className="card mt-16">
            <div className="card-title">Notifications & Alerts</div>
            {[
              ['Email notifications for attendance alerts','Enabled'],
              ['SMS alerts for at-risk students','Enabled'],
              ['Grade publish notifications','Enabled'],
              ['System maintenance alerts','Disabled'],
            ].map(([l, s]) => (
              <div key={l} className="flex-between" style={{ padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: 13.5 }}>{l}</span>
                <span className={`badge ${s==='Enabled'?'badge-emerald':'badge-neutral'}`} style={{ cursor: 'pointer' }} onClick={() => toast(`${l} toggled`,'info')}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
//  NOTIFICATIONS PAGE
// ──────────────────────────────────────────────────────────────
export function NotificationsPage() {
  const { toast } = useApp();
  const typeColor = { error: 'var(--rose)', warning: 'var(--amber)', info: 'var(--primary)', success: 'var(--emerald)' };
  const typeIcon = { error: '🚨', warning: '⚠️', info: 'ℹ️', success: '✅' };
  return (
    <div className="page-enter">
      <SectionHeader title="Notifications" subtitle="System alerts and announcements"
        actions={<button className="btn btn-ghost btn-sm" onClick={() => toast('All notifications cleared','success')}>Mark all read</button>} />
      <div className="card">
        {NOTIFICATIONS.map((n, i) => (
          <div key={i} className="notif-item">
            <div className="notif-indicator" style={{ background: typeColor[n.type] }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, marginBottom: 2, fontWeight: i === 0 ? 600 : 400 }}>
                {typeIcon[n.type]} {n.msg}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text3)' }}>{n.time}</div>
            </div>
            <button className="btn btn-ghost btn-xs" onClick={() => toast('Notification dismissed','info')}>Dismiss</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
//  MESSAGES PAGE
// ──────────────────────────────────────────────────────────────
export function MessagesPage() {
  const { toast } = useApp();
  return (
    <div className="page-enter">
      <SectionHeader title="Messages" subtitle="Internal communication" />
      <div className="grid-6-4">
        <div className="card">
          <div className="card-title">Compose Message</div>
          <div className="form-group" style={{ marginBottom: 12 }}><label className="form-label">To</label><input className="form-input" placeholder="Search recipients…" /></div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Subject</label><input className="form-input" placeholder="Message subject" /></div>
            <div className="form-group"><label className="form-label">Priority</label><select className="form-select"><option>Normal</option><option>High</option><option>Urgent</option></select></div>
          </div>
          <div className="form-group" style={{ marginBottom: 16 }}><label className="form-label">Message</label><textarea className="form-textarea" placeholder="Write your message here…" style={{ minHeight: 120 }} /></div>
          <div className="flex-center gap-8">
            <button className="btn btn-primary" onClick={() => toast('Message sent successfully!')}>Send Message</button>
            <button className="btn btn-ghost" onClick={() => toast('Draft saved','info')}>Save Draft</button>
          </div>
        </div>

        <div className="card">
          <div className="card-title">Inbox</div>
          {MESSAGES.map((m, i) => (
            <div key={i} className="activity-item" style={{ cursor: 'pointer' }} onClick={() => toast(`Opening message from ${m.from}`,'info')}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--primary-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: 'var(--primary)', flexShrink: 0 }}>{m.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: m.read ? 400 : 700, color: m.read ? 'var(--text2)' : 'var(--text)' }}>
                  {m.from} {!m.read && <span className="badge badge-primary" style={{ fontSize: 9 }}>New</span>}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text3)' }}>{m.subject}</div>
              </div>
              <div style={{ fontSize: 11, color: 'var(--text3)' }}>{m.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
//  MY COURSES (TEACHER)
// ──────────────────────────────────────────────────────────────
export function CoursesPage() {
  const { setPage, toast } = useApp();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/courses').then(r => r.json()).then(data => { setCourses(data); setLoading(false); }).catch(e => { setLoading(false); toast('Failed to fetch courses', 'error'); });
  }, []);

  return (
    <div className="page-enter">
      <SectionHeader title="My Courses" subtitle={loading ? "Loading..." : `Spring 2026 — ${courses.length} assigned courses`} />
      <div className="stats-grid">
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, color: 'var(--primary)' }}>{courses.length}</div>
          <div style={{ color: 'var(--text2)', fontSize: 13 }}>Active Courses</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, color: 'var(--emerald)' }}>
             {courses.reduce((sum, c) => sum + (c.students || 0), 0)}
          </div>
          <div style={{ color: 'var(--text2)', fontSize: 13 }}>Total Students</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, color: 'var(--amber)' }}>28</div>
          <div style={{ color: 'var(--text2)', fontSize: 13 }}>Pending Grades</div>
        </div>
      </div>
      
      {loading ? (
         <div style={{ padding: '60px 0', textAlign: 'center', color: 'var(--text3)' }}>
           <div className="spinner" style={{ margin: '0 auto 16px' }}></div>
           Loading courses...
         </div>
      ) : courses.length === 0 ? (
         <div style={{ padding: '60px 0', textAlign: 'center', color: 'var(--text3)' }}>
           <div style={{ fontSize: 40, marginBottom: 16 }}>📭</div>
           No courses assigned.
         </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {courses.map(c => (
            <div key={c.code} className="course-card">
              <div className="flex-between flex-wrap gap-16">
                <div className="flex-center gap-14">
                  <div style={{ width: 52, height: 52, borderRadius: 12, background: `color-mix(in srgb, ${c.color} 12%, transparent)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 14, color: c.color }}>{c.code}</span>
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16 }}>{c.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>{c.timeSlot} · Room {c.room} · {c.students} students</div>
                    <div style={{ marginTop: 8, width: 200 }}>
                      <ProgressBar value={c.progress} color={c.color} />
                      <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 3 }}>{c.progress}% curriculum covered</div>
                    </div>
                  </div>
                </div>
                <div className="flex-center gap-8">
                  <button className="btn btn-ghost btn-sm" onClick={() => setPage('attendance')}>📋 Attendance</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setPage('grades')}>📝 Grades</button>
                  <button className="btn btn-primary btn-sm" onClick={() => toast(`Opened ${c.code} details`,'info')}>View Course</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
//  MY GRADES (STUDENT)
// ──────────────────────────────────────────────────────────────
export function MyGradesPage() {
  return (
    <div className="page-enter">
      <SectionHeader title="My Academic Record" subtitle="Spring 2026 · Aanya Sharma · CS Year 2" />
      <div className="grid-2">
        <div className="card">
          <div className="card-title">Subject-wise Performance</div>
          {MY_SUBJECTS.map(s => (
            <div key={s.name} className="grade-row">
              <div className="grade-subject">{s.name}</div>
              <div className="grade-bar-wrap">
                <div className="progress-bar" style={{ height: 8 }}>
                  <div className="grade-fill progress-fill" style={{ width: `${s.score}%`, background: s.color, height: 8 }} />
                </div>
              </div>
              <div className="grade-score" style={{ color: s.color }}>{s.score}</div>
              <div className="grade-letter" style={{ background: `color-mix(in srgb, ${s.color} 12%, transparent)`, color: s.color }}>{s.letter}</div>
            </div>
          ))}
          <div className="divider" />
          <div className="flex-between">
            <span style={{ fontSize: 14, color: 'var(--text2)' }}>Cumulative GPA</span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700, color: 'var(--primary)' }}>3.70</span>
          </div>
        </div>
        <div className="card">
          <div className="card-title">Academic Standing</div>
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 64, fontWeight: 700, color: 'var(--primary)', lineHeight: 1 }}>3.70</div>
            <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 6 }}>CGPA · Excellent Standing</div>
            <div className="badge badge-emerald mt-12" style={{ fontSize: 12, padding: '6px 16px' }}>Dean's List Candidate</div>
          </div>
          <div className="divider" />
          {[['Rank in Class','Top 20% · ~#47 of 240'],['Credits Completed','56 / 120'],['Courses Passed','14 / 14'],['Semester GPA','3.82']].map(([l,v]) => (
            <div key={l} className="flex-between" style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 13, color: 'var(--text2)' }}>{l}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
//  MY ATTENDANCE (STUDENT)
// ──────────────────────────────────────────────────────────────
export function MyAttendancePage() {
  return (
    <div className="page-enter">
      <SectionHeader title="My Attendance" subtitle="Spring 2026 — February attendance record" />
      <div className="stats-grid">
        <div className="card" style={{ borderTop: '3px solid var(--emerald)', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, color: 'var(--emerald)' }}>47</div>
          <div style={{ color: 'var(--text2)', fontSize: 13 }}>Days Present</div>
        </div>
        <div className="card" style={{ borderTop: '3px solid var(--rose)', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, color: 'var(--rose)' }}>7</div>
          <div style={{ color: 'var(--text2)', fontSize: 13 }}>Days Absent</div>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4 }}>3 unexcused</div>
        </div>
        <div className="card" style={{ borderTop: '3px solid var(--primary)', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, color: 'var(--primary)' }}>87%</div>
          <div style={{ color: 'var(--text2)', fontSize: 13 }}>Attendance Rate</div>
          <div style={{ fontSize: 11, color: 'var(--emerald)', marginTop: 4 }}>Min required: 75%</div>
        </div>
      </div>
      <div className="grid-2">
        <div className="card">
          <div className="card-title">February 2026 Calendar</div>
          <AttCalendar data={FEB_ATTENDANCE} />
        </div>
        <div className="card">
          <div className="card-title">Subject-wise Attendance</div>
          {[
            { sub: 'Data Structures', pct: 91, classes: 22, attended: 20, color: 'var(--emerald)' },
            { sub: 'Calculus II', pct: 83, classes: 18, attended: 15, color: 'var(--primary)' },
            { sub: 'Technical Writing', pct: 94, classes: 16, attended: 15, color: 'var(--violet)' },
            { sub: 'Physics I', pct: 77, classes: 22, attended: 17, color: 'var(--amber)' },
            { sub: 'Computer Networks', pct: 88, classes: 20, attended: 18, color: 'var(--accent)' },
          ].map(s => (
            <div key={s.sub} style={{ marginBottom: 14 }}>
              <div className="flex-between" style={{ marginBottom: 5 }}>
                <span style={{ fontSize: 13.5, fontWeight: 500 }}>{s.sub}</span>
                <span style={{ color: s.color, fontWeight: 700, fontSize: 13 }}>{s.pct}%</span>
              </div>
              <ProgressBar value={s.pct} color={s.color} />
              <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 3 }}>{s.attended} of {s.classes} classes attended</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
