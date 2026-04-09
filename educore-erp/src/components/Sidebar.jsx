import React from 'react';
import { useApp } from '../context/AppContext';
import { NAV_CONFIG, ROLES } from '../data/mockData';
import * as Icons from 'lucide-react';

function NavIcon({ name, size = 15 }) {
  const Comp = Icons[name];
  return Comp ? <Comp size={size} /> : <span>•</span>;
}

export default function Sidebar() {
  const { role, switchRole, page, setPage } = useApp();
  const user = ROLES[role];
  const nav = NAV_CONFIG[role] || [];

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-mark">
          <div className="logo-icon">🎓</div>
          <div>
            <div className="logo-name">EduCore</div>
            <div className="logo-tagline">FSAD–PS13 · ERP</div>
          </div>
        </div>
      </div>

      {/* Role Switcher */}
      <div className="role-switcher">
        {['admin', 'teacher', 'student'].map(r => (
          <button key={r} className={`role-btn ${role === r ? 'active' : ''}`} onClick={() => switchRole(r)}>
            {r.charAt(0).toUpperCase() + r.slice(1)}
          </button>
        ))}
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {nav.map(section => (
          <div key={section.section}>
            <div className="nav-section-label">{section.section}</div>
            {section.items.map(item => (
              <div
                key={item.id}
                className={`nav-item ${page === item.id ? 'active' : ''}`}
                onClick={() => setPage(item.id)}
              >
                <span className="nav-icon"><NavIcon name={item.icon} /></span>
                <span>{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </div>
            ))}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="user-avatar">{user.initials}</div>
          <div>
            <div className="user-name">{user.name}</div>
            <div className="user-role">{user.role}</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
