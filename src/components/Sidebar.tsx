// ============================================================
// AgreementMaker – Sidebar Navigation Component
// ============================================================

import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/contracts/new', label: 'New Contract Form', icon: '✨' },
  { to: '/contracts', label: 'Generated Contracts', icon: '📄' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar" id="sidebar-nav">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="logo-icon">📋</span>
          <div className="logo-text">
            <h1>AgreementMaker</h1>
            <span className="logo-subtitle">Contract Generator</span>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item--active' : ''}`
            }
            id={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <span className="nav-item-icon">{item.icon}</span>
            <span className="nav-item-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-version">v1.0.0</div>
      </div>
    </aside>
  );
}
