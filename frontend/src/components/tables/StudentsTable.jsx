import React from 'react'
import { Edit2, Trash2, Eye } from 'lucide-react'

const statusBadge = (status) => {
  const styles = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
    graduated: 'bg-blue-100 text-blue-800',
    suspended: 'bg-red-100 text-red-800'
  }
  return styles[status] || styles.active
}

export default function StudentsTable({ students, onEdit, onDelete, onView, isLoading }) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="h-16 bg-gray-200 rounded animate-pulse"></div>
        ))}
      </div>
    )
  }

  if (students.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg">No students found</div>
        <div className="text-gray-400 text-sm mt-1">Add your first student to get started</div>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b bg-gray-50">
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Name</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Email</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Phone</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Course</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Batch</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Status</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Joined</th>
            <th className="px-4 py-3 text-center font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id} className="border-b hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-gray-900">{student.student_name}</td>
              <td className="px-4 py-3 text-gray-600">{student.email}</td>
              <td className="px-4 py-3 text-gray-600">{student.phone_number}</td>
              <td className="px-4 py-3 text-gray-600">{student.course}</td>
              <td className="px-4 py-3 text-gray-600 text-xs">{student.batch}</td>
              <td className="px-4 py-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusBadge(student.status)}`}>
                  {student.status}
                </span>
              </td>
              <td className="px-4 py-3 text-gray-600 text-sm">
                {new Date(student.joined_date).toLocaleDateString()}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => onView(student.id)}
                    title="View"
                    className="p-1.5 hover:bg-blue-100 rounded text-blue-600"
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    onClick={() => onEdit(student)}
                    title="Edit"
                    className="p-1.5 hover:bg-amber-100 rounded text-amber-600"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => onDelete(student.id)}
                    title="Delete"
                    className="p-1.5 hover:bg-red-100 rounded text-red-600"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
