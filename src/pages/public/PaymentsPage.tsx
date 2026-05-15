import React from 'react'
import Card from '../../components/Card'
import Button from '../../components/Button'

const PaymentsPage: React.FC = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold mb-12">Online Payments</h1>
        <Card>
          <h2 className="text-2xl font-bold mb-4">Pay Your Water Bill</h2>
          <p className="text-gray-600 mb-6">Secure online payment for your water bill</p>
          <Button variant="primary">Pay Now</Button>
        </Card>
      </div>
    </div>
  )
}

export default PaymentsPage
