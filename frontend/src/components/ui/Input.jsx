import React from 'react'

export default function Input({ label, error, ...props }){
  return (
    <label className="block">
      {label && <div className="mb-1 text-sm text-gray-700">{label}</div>}
      <input className="w-full p-2 border rounded-md bg-white" {...props} />
      {error && <div className="text-sm text-red-600 mt-1">{error}</div>}
    </label>
  )
}
