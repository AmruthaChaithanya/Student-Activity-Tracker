import React, { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import DashboardLayout from '../layouts/DashboardLayout'
import ProtectedRoute from '../routes/ProtectedRoute'

const Login = lazy(() => import('../pages/auth/Login'))
const Register = lazy(() => import('../pages/auth/Register'))
const Home = lazy(() => import('../pages/dashboard/Home'))
const Students = lazy(() => import('../pages/dashboard/Students'))
const Activities = lazy(() => import('../pages/dashboard/Activities'))
const Summary = lazy(() => import('../pages/dashboard/Summary'))

export default function AppRoutes() {
  return (
    <>
      <Helmet defaultTitle="Student Activity Tracker" />
      <Suspense fallback={<div className="p-6">Loading...</div>}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<Home />} />
            <Route path="students" element={<Students />} />
            <Route path="activities" element={<Activities />} />
            <Route path="summary" element={<Summary />} />
          </Route>

          <Route path="*" element={<div className="p-6">Not Found</div>} />
        </Routes>
      </Suspense>
    </>
  )
}
