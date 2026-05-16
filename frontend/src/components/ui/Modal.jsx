import React from 'react'
import { X } from 'lucide-react'

export default function Modal({ open, onClose, title, children }){
  if(!open) return null
  
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg p-6 w-full max-w-2xl shadow-lg"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4 border-b pb-3">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <button 
            onClick={onClose} 
            className="p-1 hover:bg-gray-100 rounded-full transition"
            title="Close modal"
          >
            <X size={24} className="text-gray-500" />
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  )
}
