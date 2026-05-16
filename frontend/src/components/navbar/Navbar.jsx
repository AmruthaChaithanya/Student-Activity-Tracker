import React from 'react'

export default function Navbar(){
  const user = JSON.parse(localStorage.getItem('sat_current_user')|| 'null')
  return (
    <header className="flex items-center justify-between bg-white border-b p-4">
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 rounded bg-gray-100">☰</button>
        <h4 className="text-lg font-semibold">Dashboard</h4>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-600">{user?.name || user?.email || 'Guest'}</div>
      </div>
    </header>
  )
}
