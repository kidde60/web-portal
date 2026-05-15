import React from 'react'
import Card from '../../components/Card'

const AnalyticsPage: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Analytics & Reports</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-2xl font-bold mb-4">Water Consumption Trend</h2>
          <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
            <p className="text-gray-500">Chart placeholder - Recharts integration needed</p>
          </div>
        </Card>
        <Card>
          <h2 className="text-2xl font-bold mb-4">Revenue Distribution</h2>
          <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
            <p className="text-gray-500">Chart placeholder - Recharts integration needed</p>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default AnalyticsPage
