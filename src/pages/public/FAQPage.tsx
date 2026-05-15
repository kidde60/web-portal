import React from 'react'
import Card from '../../components/Card'
import { mockFAQItems } from '../../mock-data'

const FAQPage: React.FC = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold mb-12">Frequently Asked Questions</h1>
        <div className="space-y-6">
          {mockFAQItems.map(item => (
            <Card key={item.id}>
              <h3 className="text-xl font-semibold mb-3">{item.question}</h3>
              <p className="text-gray-600 mb-4">{item.answer}</p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span className="bg-gray-100 px-3 py-1 rounded">{item.category}</span>
                <span>👍 {item.helpful}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FAQPage
