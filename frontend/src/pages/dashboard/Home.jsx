import React from 'react'
import Card from '../../components/ui/Card'

export default function Home(){
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>Total Students: 0</Card>
        <Card>Total Activities: 0</Card>
        <Card>Total Hours: 0</Card>
      </div>
      <Card>
        <h3 className="font-semibold mb-2">Welcome</h3>
        <p>Use the sidebar to navigate the student tracker dashboard.</p>
      </Card>
    </div>
  )
}
