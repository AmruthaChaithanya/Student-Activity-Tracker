import React, { useState, useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { studentsApi } from '../../api/mockApi'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import StudentsTable from '../../components/tables/StudentsTable'
import StudentForm from '../../features/students/StudentForm'
import useModal from '../../hooks/useModal'
import { Search, Plus } from 'lucide-react'

export default function Students() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCourse, setFilterCourse] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [editingStudent, setEditingStudent] = useState(null)
  const [viewingStudent, setViewingStudent] = useState(null)
  
  const modal = useModal()
  const viewModal = useModal()
  const qc = useQueryClient()

  const { data: students = [], isLoading } = useQuery(
    ['students', { searchQuery, filterCourse, filterStatus }],
    () => studentsApi.list({ q: searchQuery, course: filterCourse, status: filterStatus })
  )
  
  const { data: courses = [] } = useQuery(['courses'], studentsApi.getCourses)

  const addMutation = useMutation(payload => studentsApi.add(payload), {
    onSuccess: () => {
      qc.invalidateQueries(['students'])
      modal.closeModal()
      setEditingStudent(null)
    }
  })

  const editMutation = useMutation(
    ({ id, payload }) => studentsApi.update(id, payload),
    {
      onSuccess: () => {
        qc.invalidateQueries(['students'])
        modal.closeModal()
        setEditingStudent(null)
      }
    }
  )

  const deleteMutation = useMutation(id => studentsApi.delete(id), {
    onSuccess: () => qc.invalidateQueries(['students'])
  })

  function handleAddClick() {
    setEditingStudent(null)
    modal.openModal()
  }

  function handleEditClick(student) {
    setEditingStudent(student)
    modal.openModal()
  }

  async function handleViewClick(id) {
    const student = await studentsApi.getById(id)
    setViewingStudent(student)
    viewModal.openModal()
  }

  async function handleFormSubmit(data) {
    if (editingStudent) {
      await editMutation.mutateAsync({ id: editingStudent.id, payload: data })
    } else {
      await addMutation.mutateAsync(data)
    }
  }

  async function handleDeleteClick(id) {
    if (window.confirm('Are you sure you want to delete this student?')) {
      await deleteMutation.mutateAsync(id)
    }
  }

  return (
    <div className="space-y-6">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Students</h1>
          <p className="text-sm text-gray-600 mt-1">Manage and track all students</p>
        </div>
        <Button onClick={handleAddClick} className="flex items-center gap-2">
          <Plus size={18} /> Add Student
        </Button>
      </div>

      <Card>
        <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-md border border-gray-200">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none text-gray-900"
          />
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Filter by Course</label>
            <select
              value={filterCourse}
              onChange={e => setFilterCourse(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="all">All Courses</option>
              {courses.map(course => (
                <option key={course} value={course}>{course}</option>
              ))}
            </select>
          </div>
        </Card>

        <Card>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Filter by Status</label>
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="graduated">Graduated</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </Card>
      </div>

      <div className="text-sm text-gray-600">
        Showing <span className="font-semibold">{students.length}</span> student{students.length !== 1 ? 's' : ''}
      </div>

      <Card>
        <StudentsTable
          students={students}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
          onView={handleViewClick}
          isLoading={isLoading}
        />
      </Card>

      <Modal
        open={modal.open}
        onClose={modal.closeModal}
        title={editingStudent ? 'Edit Student' : 'Add New Student'}
      >
        <StudentForm
          defaultValues={editingStudent}
          onSubmit={handleFormSubmit}
          isLoading={addMutation.isLoading || editMutation.isLoading}
        />
      </Modal>

      <Modal open={viewModal.open} onClose={viewModal.closeModal} title="Student Details">
        {viewingStudent && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase">Name</div>
                <div className="text-gray-900 font-medium">{viewingStudent.student_name}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase">Email</div>
                <div className="text-gray-900 font-medium">{viewingStudent.email}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase">Phone</div>
                <div className="text-gray-900 font-medium">{viewingStudent.phone_number}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase">Course</div>
                <div className="text-gray-900 font-medium">{viewingStudent.course}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase">Batch</div>
                <div className="text-gray-900 font-medium">{viewingStudent.batch}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase">Status</div>
                <div className="text-gray-900 font-medium capitalize">{viewingStudent.status}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase">Joined Date</div>
                <div className="text-gray-900 font-medium">
                  {new Date(viewingStudent.joined_date).toLocaleDateString()}
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <button
                onClick={viewModal.closeModal}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleEditClick(viewingStudent)
                  viewModal.closeModal()
                }}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
              >
                Edit
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
