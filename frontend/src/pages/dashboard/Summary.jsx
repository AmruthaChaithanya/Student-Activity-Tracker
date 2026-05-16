import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { summaryApi } from '../../api/mockApi'
import Card from '../../components/ui/Card'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function Summary(){
  const { data, isLoading, error } = useQuery(['summary'], summaryApi.get)
  if(isLoading) return <div>Loading...</div>
  if(error) return <div className="text-red-600">Error loading summary: {error.message}</div>
  if(!data) return <div>No data available</div>

  const chartData = (data?.recentActivities || []).map((a, i)=> ({ name: a.student_name || `#${i+1}`, hours: Number(a.hours_spent || 0) }))

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>Total students: {data.totalStudents}</Card>
        <Card>Total activities: {data.totalActivities}</Card>
        <Card>Total hours: {data.totalHours}</Card>
        <Card>Most active: {data.mostActiveStudent?.name || '—'}</Card>
      </div>

      <Card>
        <h3 className="mb-3 font-semibold">Recent Activity Hours</h3>
        <div style={{ height: 240 }}>
          <ResponsiveContainer>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="hours" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  )
}
