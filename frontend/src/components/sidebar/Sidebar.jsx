import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Home, Users, Clipboard, BarChart2, LogOut } from 'lucide-react'

const items = [
  { to: '/dashboard', label: 'Dashboard', icon: <Home size={16} /> },
  { to: '/dashboard/students', label: 'Students', icon: <Users size={16} /> },
  { to: '/dashboard/activities', label: 'Activities', icon: <Clipboard size={16} /> },
  { to: '/dashboard/summary', label: 'Summary', icon: <BarChart2 size={16} /> }
]

export default function Sidebar() {
  const navigate = useNavigate()

  function handleLogout() {
    localStorage.removeItem('sat_token')
    localStorage.removeItem('sat_current_user')
    navigate('/login')
  }

  return (
    <aside className="w-64 bg-white border-r h-screen p-4 sticky top-0 hidden md:block">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Student Tracker</h3>
      </div>
      <nav className="space-y-2">
        {items.map(i => (
          <NavLink key={i.to} to={i.to} className={({isActive}) => `flex items-center gap-3 p-2 rounded-md ${isActive ? 'bg-gray-100 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
            {i.icon}
            <span>{i.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto pt-6">
        <button onClick={handleLogout} className="w-full flex items-center gap-2 text-sm text-red-600 hover:bg-red-50 p-2 rounded">
          <LogOut size={16} /> Logout
        </button>
      </div>
    </aside>
  )
}
