import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { auth } from '../../api/mockApi'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(4)
})

export default function Login(){
  const navigate = useNavigate()
  const { register, handleSubmit, formState:{ errors } } = useForm({ resolver: zodResolver(schema) })

  async function onSubmit(data){
    try{
      await auth.login(data)
      navigate('/dashboard')
    }catch(e){
      alert(e.message)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold">Sign in</h1>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded shadow">
          <label className="block">
            <div className="text-sm mb-1">Email</div>
            <input {...register('email')} className="w-full p-2 border rounded" />
            {errors.email && <div className="text-red-600 text-sm">{errors.email.message}</div>}
          </label>
          <label className="block">
            <div className="text-sm mb-1">Password</div>
            <input type="password" {...register('password')} className="w-full p-2 border rounded" />
            {errors.password && <div className="text-red-600 text-sm">{errors.password.message}</div>}
          </label>
          <div className="flex items-center justify-between">
            <button className="px-4 py-2 bg-indigo-600 text-white rounded">Sign in</button>
            <Link to="/register" className="text-sm text-indigo-600">Create account</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
