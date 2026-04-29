import { NavLink } from 'react-router-dom'

const navItems = [
  { path: '/', label: 'Dashboard' },
  { path: '/workout', label: 'Workout' },
  { path: '/nutrition', label: 'Nutrition' },
  { path: '/progress', label: 'Progress' },
  { path: '/chat', label: 'Coach Chat' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span>AI Gym</span>
        <small>Fitness Assistant</small>
      </div>
      <nav>
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} className={({ isActive }) => (isActive ? 'active' : '')} end>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <strong>Deadline:</strong>
        <p>25 Feb 2026</p>
      </div>
    </aside>
  )
}
