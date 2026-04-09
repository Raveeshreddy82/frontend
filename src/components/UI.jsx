import React from 'react';
import { useApp } from '../context/AppContext';

// ─── BADGE ────────────────────────────────────────────────────
export function Badge({ children, variant = 'neutral', className = '' }) {
  return <span className={`badge badge-${variant} ${className}`}>{children}</span>;
}

// ─── STAT CARD ────────────────────────────────────────────────
export function StatCard({ icon, value, label, change, changeType = 'up', color = 'primary' }) {
  const colors = {
    primary: { icon: 'var(--primary)', bg: 'var(--primary-bg)' },
    accent: { icon: 'var(--accent)', bg: 'var(--accent-bg)' },
    emerald: { icon: 'var(--emerald)', bg: 'var(--emerald-bg)' },
    amber: { icon: 'var(--amber)', bg: 'var(--amber-bg)' },
    rose: { icon: 'var(--rose)', bg: 'var(--rose-bg)' },
    violet: { icon: 'var(--violet)', bg: 'var(--violet-bg)' },
  };
  const c = colors[color] || colors.primary;
  return (
    <div className={`stat-card ${color}`}>
      <div className="stat-icon-wrap" style={{ background: c.bg }}>
        <span style={{ fontSize: 20, color: c.icon }}>{icon}</span>
      </div>
      <div className="stat-value" style={{ color: c.icon }}>{value}</div>
      <div className="stat-label">{label}</div>
      {change && (
        <div className={`stat-change change-${changeType}`}>
          {changeType === 'up' ? '↑' : changeType === 'down' ? '↓' : '→'} {change}
        </div>
      )}
    </div>
  );
}

// ─── ATTENDANCE CALENDAR ─────────────────────────────────────
export function AttCalendar({ data }) {
  const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const typeMap = { P: 'att-present', A: 'att-absent', L: 'att-late', W: 'att-weekend', F: 'att-future' };
  const labelMap = { P: 'P', A: 'A', L: 'L', W: '', F: '' };
  return (
    <div className="att-calendar">
      <div className="att-day-headers">
        {days.map(d => <div key={d} className="att-day-header">{d}</div>)}
      </div>
      <div className="att-cells">
        {data.map((s, i) => (
          <div key={i} className={`att-cell ${typeMap[s] || 'att-empty'}`} title={
            s === 'P' ? 'Present' : s === 'A' ? 'Absent' : s === 'L' ? 'Late' : s === 'F' ? 'Upcoming' : 'Weekend'
          }>
            {labelMap[s]}
          </div>
        ))}
      </div>
      <div className="flex-center flex-wrap gap-8 mt-12">
        {[['att-present','Present'],['att-absent','Absent'],['att-late','Late'],['att-weekend','Weekend']].map(([cls, lbl]) => (
          <span key={lbl} className="flex-center gap-4" style={{ fontSize: 11, color: 'var(--text3)' }}>
            <span className={`att-cell ${cls}`} style={{ width: 12, height: 12, display: 'inline-flex' }}></span>
            {lbl}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── PROGRESS BAR ─────────────────────────────────────────────
export function ProgressBar({ value, color = 'var(--primary)', height = 6 }) {
  return (
    <div className="progress-bar" style={{ height }}>
      <div className="progress-fill" style={{ width: `${value}%`, background: color, height }} />
    </div>
  );
}

// ─── ACTIVITY FEED ─────────────────────────────────────────────
export function ActivityItem({ icon, bg, text, time }) {
  return (
    <div className="activity-item">
      <div className="activity-dot" style={{ background: bg }}>{icon}</div>
      <div className="activity-content">
        <div className="activity-text">{text}</div>
        <div className="activity-time">{time}</div>
      </div>
    </div>
  );
}

// ─── TOAST CONTAINER ─────────────────────────────────────────
export function ToastContainer() {
  const { toasts } = useApp();
  const icons = { success: '✅', info: 'ℹ️', warning: '⚠️', error: '❌' };
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span>{icons[t.type]}</span>
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

// ─── MODAL ────────────────────────────────────────────────────
export function Modal({ open, title, onClose, children }) {
  if (!open) return null;
  return (
    <div className={`modal-overlay ${open ? 'open' : ''}`} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">{title}</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── TABS ─────────────────────────────────────────────────────
export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="tabs">
      {tabs.map(t => (
        <button key={t.id} className={`tab-btn ${active === t.id ? 'active' : ''}`} onClick={() => onChange(t.id)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

// ─── DONUT ────────────────────────────────────────────────────
export function Donut({ pct, color, size = 110 }) {
  const r = 40, circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  const gap = circ - dash;
  return (
    <div className="donut-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--surface2)" strokeWidth="10" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="10"
          strokeDasharray={`${dash} ${gap}`} strokeLinecap="round" />
      </svg>
      <div className="donut-center">
        <div className="donut-value" style={{ color }}>{pct}%</div>
        <div className="donut-sub">Attendance</div>
      </div>
    </div>
  );
}

// ─── SECTION HEADER ───────────────────────────────────────────
export function SectionHeader({ title, subtitle, actions }) {
  return (
    <div className="section-header">
      <div>
        <h1 className="section-title">{title}</h1>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="flex-center gap-8">{actions}</div>}
    </div>
  );
}
