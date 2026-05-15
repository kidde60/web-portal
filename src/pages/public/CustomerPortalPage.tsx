import React from 'react'
import Card from '../../components/Card'
import { mockCustomerAccounts, mockBills } from '../../mock-data'

const CustomerPortalPage: React.FC = () => {
  const account = mockCustomerAccounts[0]
  const bills = mockBills.filter(b => b.accountId === account.id)

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold mb-12">Customer Portal</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card>
            <h3 className="text-gray-600 text-sm">Account Number</h3>
            <p className="text-2xl font-bold">{account.accountNumber}</p>
          </Card>
          <Card>
            <h3 className="text-gray-600 text-sm">Current Balance</h3>
            <p className="text-2xl font-bold text-primary-600">${account.balance.toFixed(2)}</p>
          </Card>
          <Card>
            <h3 className="text-gray-600 text-sm">Status</h3>
            <p className="text-2xl font-bold text-green-600">{account.status}</p>
          </Card>
        </div>

        <h2 className="text-3xl font-bold mb-6">Recent Bills</h2>
        <div className="space-y-4">
          {bills.map(bill => (
            <Card key={bill.id}>
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold">{bill.billNumber}</p>
                  <p className="text-gray-600">{bill.billingPeriod}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">${bill.amount.toFixed(2)}</p>
                  <p className={`text-sm ${bill.status === 'paid' ? 'text-green-600' : 'text-red-600'}`}>
                    {bill.status}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CustomerPortalPage
