import React from 'react'
import Card from '../../components/Card'

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold mb-8">About BOR Water Utility</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-4">
              To provide reliable, sustainable, and affordable water services to our communities while maintaining the highest standards of quality and customer service.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="text-lg text-gray-600 mb-4">
              To be the leading water utility provider, recognized for innovation, efficiency, and commitment to environmental stewardship.
            </p>
          </div>
        </div>

        <h2 className="text-3xl font-bold mb-8">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card>
            <h3 className="text-xl font-semibold mb-2">Reliability</h3>
            <p className="text-gray-600">Consistent, dependable service you can count on</p>
          </Card>
          <Card>
            <h3 className="text-xl font-semibold mb-2">Sustainability</h3>
            <p className="text-gray-600">Protecting water resources for future generations</p>
          </Card>
          <Card>
            <h3 className="text-xl font-semibold mb-2">Transparency</h3>
            <p className="text-gray-600">Open communication with our customers and stakeholders</p>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default AboutPage
