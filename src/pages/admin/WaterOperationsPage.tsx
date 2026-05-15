import React from 'react'
import Card from '../../components/Card'
import { mockReservoirs, mockPipelines } from '../../mock-data'

const WaterOperationsPage: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Water Operations</h1>
      
      <h2 className="text-2xl font-bold mb-4">Reservoirs</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {mockReservoirs.map(res => (
          <Card key={res.id}>
            <h3 className="font-semibold mb-2">{res.name}</h3>
            <p className="text-gray-600 text-sm mb-2">Capacity: {res.capacity}m³</p>
            <p className="text-gray-600 text-sm">Current: {res.currentLevel}m³</p>
            <div className="mt-4 bg-gray-200 rounded-full h-2">
              <div className="bg-primary-600 h-2 rounded-full" style={{width: `${(res.currentLevel/res.capacity)*100}%`}}></div>
            </div>
          </Card>
        ))}
      </div>

      <h2 className="text-2xl font-bold mb-4">Pipelines</h2>
      <div className="space-y-4">
        {mockPipelines.map(pipe => (
          <Card key={pipe.id}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold">{pipe.name}</h3>
                <p className="text-gray-600 text-sm">Length: {pipe.length}km | Diameter: {pipe.diameter}mm</p>
              </div>
              <span className={`px-3 py-1 rounded text-sm ${pipe.status === 'operational' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {pipe.status}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default WaterOperationsPage
