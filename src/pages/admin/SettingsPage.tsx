import React from 'react'
import Card from '../../components/Card'
import Button from '../../components/Button'

const SettingsPage: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">System Settings</h1>
      
      <div className="space-y-6">
        <Card>
          <h2 className="text-2xl font-bold mb-4">General Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">System Name</label>
              <input type="text" defaultValue="BOR Water Utility" className="w-full px-4 py-2 border rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <input type="email" defaultValue="admin@borwater.com" className="w-full px-4 py-2 border rounded" />
            </div>
            <Button variant="primary">Save Changes</Button>
          </div>
        </Card>

        <Card>
          <h2 className="text-2xl font-bold mb-4">Security Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <Button variant="outline">Change Password</Button>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Two-Factor Authentication</label>
              <Button variant="outline">Enable 2FA</Button>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-2xl font-bold mb-4">Backup & Recovery</h2>
          <div className="space-y-4">
            <p className="text-gray-600">Last backup: 2024-02-15 10:30 AM</p>
            <Button variant="outline">Create Backup Now</Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default SettingsPage
