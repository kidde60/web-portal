import React from "react";
import Card from "../../components/Card";
import { mockDashboardStats } from "../../mock-data";

const DashboardPage: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <p className="text-gray-600 text-sm">Total Customers</p>
          <p className="text-3xl font-bold text-primary-600">
            {mockDashboardStats.totalCustomers.toLocaleString()}
          </p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm">Active Connections</p>
          <p className="text-3xl font-bold text-secondary-600">
            {mockDashboardStats.activeConnections.toLocaleString()}
          </p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm">Total Revenue</p>
          <p className="text-3xl font-bold text-primary-600">
            ${(mockDashboardStats.totalRevenue / 1000000).toFixed(1)}M
          </p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm">Outstanding Bills</p>
          <p className="text-3xl font-bold text-red-600">
            ${(mockDashboardStats.outstandingBills / 1000).toFixed(0)}K
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-2xl font-bold mb-4">Water Production</h2>
          <p className="text-4xl font-bold text-primary-600">
            {mockDashboardStats.waterProduction}K m³/day
          </p>
        </Card>
        <Card>
          <h2 className="text-2xl font-bold mb-4">System Efficiency</h2>
          <p className="text-4xl font-bold text-secondary-600">
            {mockDashboardStats.systemEfficiency}%
          </p>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
