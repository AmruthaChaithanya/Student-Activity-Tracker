import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'

const schema = z.object({
  student_name: z.string().min(3, 'Student name must be at least 3 characters'),
  email: z.string().email('Invalid email address'),
  phone_number: z.string().regex(/^[0-9]{10}$/, 'Phone number must be 10 digits'),
  course: z.string().min(1, 'Please select a course'),
  batch: z.string().min(1, 'Batch is required'),
  joined_date: z.string().min(1, 'Join date is required'),
  status: z.string().min(1, 'Please select a status')
})

export default function StudentForm({ defaultValues = null, onSubmit, isLoading = false }) {
  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      status: 'active',
      ...(defaultValues || {})
    }
  })

  useEffect(() => {
    if (defaultValues && !defaultValues.id && !defaultValues.joined_date) {
      reset(prev => ({
        ...prev,
        joined_date: new Date().toISOString().split('T')[0]
      }))
    } else if (!defaultValues) {
      reset({
        status: 'active',
        joined_date: new Date().toISOString().split('T')[0]
      })
    }
  }, [defaultValues?.id, reset])

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <label className="block">
          <div className="text-sm font-medium text-gray-700 mb-1">Student Name *</div>
          <input
            type="text"
            placeholder="Name"
            {...register('student_name')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500"
          />
          {errors.student_name && <div className="text-red-600 text-sm mt-1">{errors.student_name.message}</div>}
        </label>

        <label className="block">
          <div className="text-sm font-medium text-gray-700 mb-1">Email *</div>
          <input
            type="email"
            placeholder="name@email.com"
            {...register('email')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500"
          />
          {errors.email && <div className="text-red-600 text-sm mt-1">{errors.email.message}</div>}
        </label>

        <label className="block">
          <div className="text-sm font-medium text-gray-700 mb-1">Phone Number *</div>
          <input
            type="tel"
            placeholder="9876543210"
            {...register('phone_number')}
            maxLength="10"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500"
          />
          {errors.phone_number && <div className="text-red-600 text-sm mt-1">{errors.phone_number.message}</div>}
        </label>

        <label className="block">
          <div className="text-sm font-medium text-gray-700 mb-1">Course *</div>
          <select
            {...register('course')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500"
          >
            <option value="">Select a course</option>
            <option value="Net Malayalam">Net Malayalam</option>
            <option value="Net English">Net English</option>
          </select>
          {errors.course && <div className="text-red-600 text-sm mt-1">{errors.course.message}</div>}
        </label>

        <label className="block">
          <div className="text-sm font-medium text-gray-700 mb-1">Batch *</div>
          <input
            type="text"
            placeholder="Batch-2024-01"
            {...register('batch')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500"
          />
          {errors.batch && <div className="text-red-600 text-sm mt-1">{errors.batch.message}</div>}
        </label>

        <label className="block">
          <div className="text-sm font-medium text-gray-700 mb-1">Joined Date *</div>
          <input
            type="date"
            {...register('joined_date')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500"
          />
          {errors.joined_date && <div className="text-red-600 text-sm mt-1">{errors.joined_date.message}</div>}
        </label>

        <label className="block">
          <div className="text-sm font-medium text-gray-700 mb-1">Status *</div>
          <select
            {...register('status')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="graduated">Qualified</option>
          </select>
          {errors.status && <div className="text-red-600 text-sm mt-1">{errors.status.message}</div>}
        </label>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="submit"
          disabled={isLoading}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
        >
          {isLoading ? 'Saving...' : 'Save Student'}
        </button>
      </div>
    </form>
  )
}
