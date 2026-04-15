import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'

const Logo = () => (
  <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
    <path d="M4 22 L14 6 L24 22" stroke="#1D9E75" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <path d="M9 17 L19 17" stroke="#1D9E75" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

const navItems = [
  {
    to: '/', label: 'Dashboard', exact: true,
    icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="9" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="1" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="9" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5"/></svg>
  },
  {
    to: '/firms', label: 'Accounting Firms',
    icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 13V7.5L8 3l6 4.5V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><rect x="5.5" y="9" width="5" height="4" rx="0.5" stroke="currentColor" strokeWidth="1.5"/></svg>
  },
]

export default function Layout() {
  const nav = useNavigate()
  const [showLogout, setShowLogout] = useState(false)

  function logout() {
    localStorage.removeItem('ap_admin_auth')
    nav('/login')
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <aside className="w-56 bg-dark flex flex-col flex-shrink-0">
        <div className="px-4 py-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <Logo />
            <div>
              <div className="text-white text-sm font-semibold tracking-tight">AuditPath</div>
              <div className="text-teal-light/50 text-xs">Admin Panel</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <div className="text-teal-light/30 text-xs font-medium uppercase tracking-wider px-3 mb-2">Navigation</div>
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <span className="flex-shrink-0">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-white/10">
          <div className="flex items-center gap-2.5 px-3 py-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-teal/30 border border-teal/40 flex items-center justify-center text-teal-light text-xs font-semibold flex-shrink-0">
              JP
            </div>
            <div className="min-w-0">
              <div className="text-white/80 text-xs font-medium truncate">Jess — Auditor</div>
              <div className="text-teal-light/40 text-xs truncate">jess@auditpath.com.au</div>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-red-400/70 hover:text-red-400 hover:bg-red-400/10 transition-all duration-150"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M5 2H2.5A1.5 1.5 0 001 3.5v7A1.5 1.5 0 002.5 12H5M9.5 10L13 7m0 0L9.5 4M13 7H5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Sign out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-gray-50">
        <Outlet />
      </main>
    </div>
  )
}
