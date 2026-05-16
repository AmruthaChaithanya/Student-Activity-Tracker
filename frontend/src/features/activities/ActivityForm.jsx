import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'

const schema = z.object({
  student_name: z.string().min(2),
  email: z.string().email(),
  course: z.string().min(1),
  activity_type: z.string().min(1),
  topic: z.string().min(1),
  hours_spent: z.number().min(0),
  activity_date: z.string().min(1),
  mentor_name: z.string().optional(),
  status: z.string().optional(),
  score: z.union([z.number().min(0), z.undefined()]).optional()
})

export default function ActivityForm({ defaultValues = {}, onSubmit }){
  const { register, handleSubmit, watch, formState:{ errors } } = useForm({ resolver: zodResolver(schema), defaultValues })
  const type = watch('activity_type')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <label className="block"><div className="text-sm">Student name</div><input {...register('student_name', { required: true })} className="w-full p-2 border rounded" /></label>
        <label className="block"><div className="text-sm">Email</div><input {...register('email')} className="w-full p-2 border rounded" /></label>
        <label className="block"><div className="text-sm">Course</div><input {...register('course')} className="w-full p-2 border rounded" /></label>
        <label className="block"><div className="text-sm">Activity type</div><select {...register('activity_type')} className="w-full p-2 border rounded"><option value="Lecture">Lecture</option><option value="Assignment">Assignment</option><option value="Exam">Exam</option></select></label>
        <label className="block"><div className="text-sm">Topic</div><input {...register('topic')} className="w-full p-2 border rounded" /></label>
        <label className="block"><div className="text-sm">Hours spent</div><input type="number" step="0.5" {...register('hours_spent', { valueAsNumber: true })} className="w-full p-2 border rounded" /></label>
        <label className="block"><div className="text-sm">Activity date</div><input type="date" {...register('activity_date')} className="w-full p-2 border rounded" /></label>
        <label className="block"><div className="text-sm">Mentor name</div><input {...register('mentor_name')} className="w-full p-2 border rounded" /></label>
        <label className="block"><div className="text-sm">Status</div><select {...register('status')} className="w-full p-2 border rounded"><option value="completed">Completed</option><option value="pending">Pending</option></select></label>
        {type === 'Exam' && (
          <label className="block"><div className="text-sm">Score</div><input type="number" {...register('score', { valueAsNumber: true })} className="w-full p-2 border rounded" /></label>
        )}
      </div>
      <div className="flex justify-end">
        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button>
      </div>
    </form>
  )
}
