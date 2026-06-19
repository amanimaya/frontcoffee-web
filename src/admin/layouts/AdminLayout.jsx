import { NavLink, Outlet, Link } from 'react-router-dom';
import './AdminLayout.css';

const ADMIN_LINKS = [
  { label: 'Menu', path: '/admin/menu' },
  { label: 'Gallery', path: '/admin/gallery' },
  { label: 'Café Info', path: '/admin/cafe-info' },
  { label: 'Contacts', path: '/admin/contacts' },
];

/**
 * Admin dashboard layout with sidebar navigation
 */
export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar" aria-label="Admin navigation">
        <div className="admin-sidebar__header">
          <Link to="/" className="admin-sidebar__brand">
            Brew & Bloom
          </Link>
          <span className="admin-sidebar__badge">Admin</span>
        </div>
        <nav>
          <ul className="admin-sidebar__nav">
            {ADMIN_LINKS.map(({ label, path }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  className={({ isActive }) =>
                    `admin-sidebar__link ${isActive ? 'admin-sidebar__link--active' : ''}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <Link to="/" className="admin-sidebar__back">
          ← Back to Website
        </Link>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
