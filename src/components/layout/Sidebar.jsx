import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  LayoutDashboard, Package, History,
  BarChart2, Settings, LogOut, X,
} from 'lucide-react'

const NAV_MAIN = [
  { to: '/admin/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/admin/products', label: 'Products', Icon: Package },
  { to: '/admin/sales-history', label: 'Sales History', Icon: History },
  { to: '/admin/reports', label: 'Reports', Icon: BarChart2 },
]

const NAV_BOTTOM = [
  { to: '/admin/settings', label: 'Settings', Icon: Settings },
]

const initials = (name = '') =>
  name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()

export default function Sidebar({ open = false, onClose = () => {} }) {
  const { currentUser, logout } = useAuth()

  return (
    <>
      {/* Overlay for mobile when sidebar is open */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      />

      <aside
        className={`fixed inset-y-0 left-0 flex flex-col overflow-hidden transform transition-transform z-50 md:translate-x-0 md:z-30 ${open ? 'translate-x-0' : '-translate-x-full'}`}
        style={{
          width: 250,
          backgroundColor: '#E6F2F1',
        }}
      >

        {/* Mobile close button */}
        <div className="absolute top-3 right-3 md:hidden">
          <button onClick={onClose} className="p-2 rounded-lg text-gray-600 hover:bg-gray-100">
            <X size={16} />
          </button>
        </div>

      {/* -- Header ------------------------------- */}
      <div className="px-6 py-6 border-b border-gray-300 flex items-center gap-3">
        <div className="w-8 h-8 border border-gray-500 flex items-center justify-center text-sm font-bold">
          AVA
        </div>
        <span className="text-lg font-semibold text-gray-800">Shop Assistance</span>
      </div>

      {/* -- Navigation -------------------------- */}
      <nav className="flex-1 px-4 py-6 overflow-y-auto overflow-x-hidden flex flex-col gap-6">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-600 px-2 mb-3">
            Main Menu
          </p>
          <ul className="space-y-2">
            {NAV_MAIN.map(({ to, label, Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) => {
                    return `w-full flex items-center gap-3 px-4 py-2.5 rounded text-sm font-medium transition-all ${isActive ? 'bg-teal-500 text-white' : 'text-gray-700 hover:bg-gray-200'}`
                  }}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Preferences */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-600 px-2 mb-3">
            Preferences
          </p>
          <ul className="space-y-2">
            {NAV_BOTTOM.map(({ to, label, Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) => {
                    return `w-full flex items-center gap-3 px-4 py-2.5 rounded text-sm font-medium transition-all ${isActive ? 'bg-teal-500 text-white' : 'text-gray-700 hover:bg-gray-200'}`
                  }}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

      </nav>

      <div className="border-t border-gray-300" />

      {/* -- User footer ------------------------- */}
      <div className="px-4 py-4">

        {/* User card */}
        <div className="flex items-center gap-3 px-3 py-3 rounded border border-gray-300 mb-3 bg-white">
          <div className="w-10 h-10 rounded border border-gray-400 flex items-center justify-center text-gray-700 text-xs font-bold flex-shrink-0">
            {initials(currentUser?.name)}
          </div>
          <div className="min-w-0">
            <div className="text-gray-900 text-sm font-semibold leading-tight truncate">
              {currentUser?.name}
            </div>
            <div className="text-gray-600 text-xs capitalize">
              {currentUser?.role}
            </div>
          </div>
        </div>

        {/* Sign out */}
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded text-sm text-gray-700 hover:bg-gray-200 transition-all font-medium"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>

      </div>

      </aside>
    </>
  )
}
