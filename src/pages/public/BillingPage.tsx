import React from 'react'
import Card from '../../components/Card'

const BillingPage: React.FC = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold mb-12">Water Billing</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card><h3 className="text-2xl font-bold mb-2">Billing Cycle</h3><p>Monthly billing based on meter readings</p></Card>
          <Card><h3 className="text-2xl font-bold mb-2">Payment Options</h3><p>Online, bank transfer, cash, or check</p></Card>
          <Card><h3 className="text-2xl font-bold mb-2">Rate Structure</h3><p>Transparent tiered pricing system</p></Card>
          <Card><h3 className="text-2xl font-bold mb-2">Assistance Programs</h3><p>Financial assistance for eligible customers</p></Card>
        </div>
      </div>
    </div>
  )
}

export default BillingPage
