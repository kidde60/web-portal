import React from 'react'
import Card from '../../components/Card'
import { mockCustomerAccounts } from '../../mock-data'

const CustomerManagementPage: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Customer Management</h1>
      <div className="space-y-4">
        {mockCustomerAccounts.slice(0, 10).map(customer => (
          <Card key={customer.id}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold">{customer.accountNumber}</h3>
                <p className="text-gray-600 text-sm">Balance: ${customer.balance.toFixed(2)}</p>
              </div>
              <span className={`px-3 py-1 rounded text-sm ${customer.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {customer.status}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default CustomerManagementPage
