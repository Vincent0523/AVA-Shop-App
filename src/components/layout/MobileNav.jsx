import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Package, History, BarChart2 } from 'lucide-react'

export default function MobileNav() {
  const items = [
    { to: '/admin/dashboard', Icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/products',  Icon: Package,         label: 'Products'  },
    { to: '/admin/sales-history', Icon: History,     label: 'Sales'     },
    { to: '/admin/reports',    Icon: BarChart2,       label: 'Reports'   },
  ]

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 md:hidden">
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-lg px-2 py-2 flex items-center gap-1">
        {items.map(({ to, Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `flex flex-col items-center px-3 py-2 rounded-xl text-xs ${isActive ? 'text-brand-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <Icon size={18} />
            <span className="mt-0.5 hidden sm:block">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
