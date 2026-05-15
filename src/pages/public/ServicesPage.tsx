import React from 'react'
import Card from '../../components/Card'

const ServicesPage: React.FC = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold mb-12">Our Services</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card><h3 className="text-2xl font-bold mb-2">Water Supply</h3><p>24/7 reliable water supply with quality assurance</p></Card>
          <Card><h3 className="text-2xl font-bold mb-2">Smart Metering</h3><p>Advanced meter technology for accurate billing</p></Card>
          <Card><h3 className="text-2xl font-bold mb-2">Emergency Response</h3><p>Rapid response to water emergencies and outages</p></Card>
          <Card><h3 className="text-2xl font-bold mb-2">Maintenance</h3><p>Preventive and corrective maintenance services</p></Card>
        </div>
      </div>
    </div>
  )
}

export default ServicesPage
