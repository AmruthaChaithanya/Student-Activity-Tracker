import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { activitiesApi } from '../../api/mockApi'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import ActivityForm from '../../features/activities/ActivityForm'
import useModal from '../../hooks/useModal'

function ActivityRow({ a }){
  return (
    <tr>
      <td className="p-2 border-b">{a.student_name}</td>
      <td className="p-2 border-b">{a.activity_type}</td>
      <td className="p-2 border-b">{a.topic}</td>
      <td className="p-2 border-b">{a.hours_spent}</td>
    </tr>
  )
}

export default function Activities(){
  const [q, setQ] = useState('')
  const modal = useModal()
  const qc = useQueryClient()

  const { data = [], isLoading } = useQuery(['activities', q], ()=> activitiesApi.list({ q }))
  const addMutation = useMutation(activitiesApi.add, {
    onSuccess: ()=> qc.invalidateQueries(['activities'])
  })

  async function handleAdd(values){
    await addMutation.mutateAsync(values)
    modal.closeModal()
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Activities</h2>
        <div className="flex items-center gap-2">
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search" className="p-2 border rounded" />
          <Button onClick={modal.openModal}>Add Activity</Button>
        </div>
      </div>

      <Card>
        {isLoading ? (
          <div>Loading...</div>
        ) : data.length === 0 ? (
          <div className="text-center text-gray-500 p-8">No activities yet. Add your first activity.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="text-left text-sm text-gray-500"><tr><th className="p-2">Student</th><th className="p-2">Type</th><th className="p-2">Topic</th><th className="p-2">Hours</th></tr></thead>
              <tbody>
                {data.map(a=> <ActivityRow key={a.id} a={a} />)}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal open={modal.open} onClose={modal.closeModal} title="Add Activity">
        <ActivityForm onSubmit={handleAdd} />
      </Modal>
    </div>
  )
}
