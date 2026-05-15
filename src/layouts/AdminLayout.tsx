import React from 'react'
import { Outlet } from 'react-router-dom'

const AdminLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6 hidden md:block">
        <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>
        <nav className="space-y-2">
          <a href="/admin" className="block px-4 py-2 rounded hover:bg-gray-800">Dashboard</a>
          <a href="/admin/water-operations" className="block px-4 py-2 rounded hover:bg-gray-800">Water Operations</a>
          <a href="/admin/asset-management" className="block px-4 py-2 rounded hover:bg-gray-800">Assets</a>
          <a href="/admin/workflow" className="block px-4 py-2 rounded hover:bg-gray-800">Workflow</a>
          <a href="/admin/analytics" className="block px-4 py-2 rounded hover:bg-gray-800">Analytics</a>
          <a href="/admin/reports" className="block px-4 py-2 rounded hover:bg-gray-800">Reports</a>
          <a href="/admin/integrations" className="block px-4 py-2 rounded hover:bg-gray-800">Integrations</a>
          <a href="/admin/customers" className="block px-4 py-2 rounded hover:bg-gray-800">Customers</a>
          <a href="/admin/notifications" className="block px-4 py-2 rounded hover:bg-gray-800">Notifications</a>
          <a href="/admin/settings" className="block px-4 py-2 rounded hover:bg-gray-800">Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
