import React from 'react'
import Card from '../../components/Card'
import { mockIncidentReports } from '../../mock-data'

const ReportsPage: React.FC = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold mb-12">Reports & Incidents</h1>
        <div className="space-y-6">
          {mockIncidentReports.map(report => (
            <Card key={report.id}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{report.reportNumber}</h3>
                  <p className="text-gray-600 mb-2">{report.description}</p>
                  <p className="text-sm text-gray-500">Location: {report.location}</p>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-3 py-1 rounded text-sm font-medium ${
                    report.severity === 'critical' ? 'bg-red-100 text-red-800' :
                    report.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {report.severity}
                  </span>
                  <p className="mt-2 text-sm font-medium">{report.status}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ReportsPage
