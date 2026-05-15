import React from 'react'
import Card from '../../components/Card'

const AdminReportsPage: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Reports</h1>
      <div className="space-y-4">
        <Card><h3 className="font-semibold">Daily Operations Report</h3><p className="text-gray-600 text-sm">Generated daily at 11:59 PM</p></Card>
        <Card><h3 className="font-semibold">Weekly Revenue Report</h3><p className="text-gray-600 text-sm">Generated every Monday</p></Card>
        <Card><h3 className="font-semibold">Monthly Analytics Report</h3><p className="text-gray-600 text-sm">Generated on the 1st of each month</p></Card>
        <Card><h3 className="font-semibold">Maintenance Report</h3><p className="text-gray-600 text-sm">Track all maintenance activities</p></Card>
      </div>
    </div>
  )
}

export default AdminReportsPage
