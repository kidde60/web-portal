import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
} from "recharts";
import { TrendingUp, TrendingDown, Download } from "lucide-react";
import Button from "../../components/Button";
import { useToastContext } from "../../context/ToastContext";

// Mock data generators
const generateRevenueData = () => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  return months.map((month) => ({
    month,
    revenue: Math.floor(Math.random() * 50000) + 100000,
    target: 120000,
    expenses: Math.floor(Math.random() * 40000) + 60000,
  }));
};

const generateCustomerAcquisition = () => {
  const weeks = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"];
  return weeks.map((week) => ({
    week,
    newCustomers: Math.floor(Math.random() * 50) + 10,
    churnedCustomers: Math.floor(Math.random() * 10) + 2,
  }));
};

const generateComplaintResolution = () => {
  return [
    { range: "0-24h", count: 45, percentage: 35 },
    { range: "24-48h", count: 38, percentage: 30 },
    { range: "48-72h", count: 28, percentage: 22 },
    { range: "72h+", count: 18, percentage: 13 },
  ];
};

const generatePaymentMetrics = () => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return days.map((day) => ({
    day,
    successful: Math.floor(Math.random() * 80) + 50,
    failed: Math.floor(Math.random() * 10) + 2,
    pending: Math.floor(Math.random() * 15) + 5,
  }));
};

const generateSystemUptime = () => {
  return [
    { period: "Week 1", uptime: 99.8 },
    { period: "Week 2", uptime: 99.9 },
    { period: "Week 3", uptime: 99.7 },
    { period: "Week 4", uptime: 99.95 },
  ];
};

const generateComplaintTrends = () => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  return months.map((month) => ({
    month,
    leakage: Math.floor(Math.random() * 30) + 10,
    noWater: Math.floor(Math.random() * 25) + 5,
    billing: Math.floor(Math.random() * 20) + 5,
    meterFault: Math.floor(Math.random() * 15) + 3,
  }));
};

const AdvancedAnalyticsPage: React.FC = () => {
  const { success, info } = useToastContext();
  const [dateRange, setDateRange] = useState("6m");

  const revenueData = generateRevenueData();
  const customerData = generateCustomerAcquisition();
  const complaintResolution = generateComplaintResolution();
  const paymentMetrics = generatePaymentMetrics();
  const systemUptime = generateSystemUptime();
  const complaintTrends = generateComplaintTrends();

  const handleExport = (type: string) => {
    success("Export Started", `Exporting ${type} data as CSV...`);
    setTimeout(() => {
      success("Export Complete", `${type} data has been downloaded`);
    }, 2000);
  };

  const handleDateRangeChange = (range: string) => {
    setDateRange(range);
    info("Date Range Updated", `Showing data for last ${range}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Advanced Analytics
              </h1>
              <p className="text-gray-600 mt-1">
                Comprehensive system insights and metrics
              </p>
            </div>
            <div className="flex gap-3">
              <select
                value={dateRange}
                onChange={(e) => handleDateRangeChange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <option value="1m">Last Month</option>
                <option value="3m">Last 3 Months</option>
                <option value="6m">Last 6 Months</option>
                <option value="1y">Last Year</option>
              </select>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4" />
                Export Report
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            {
              label: "Total Revenue",
              value: "₹2.4M",
              change: "+12.5%",
              trend: "up",
            },
            {
              label: "New Customers",
              value: "342",
              change: "+8.2%",
              trend: "up",
            },
            {
              label: "Avg Resolution Time",
              value: "28h",
              change: "-5.3%",
              trend: "down",
            },
            {
              label: "System Uptime",
              value: "99.85%",
              change: "+0.15%",
              trend: "up",
            },
          ].map((kpi, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition"
            >
              <p className="text-sm font-medium text-gray-600">{kpi.label}</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {kpi.value}
              </p>
              <div className="flex items-center gap-2 mt-3">
                {kpi.trend === "up" ? (
                  <TrendingUp className="w-4 h-4 text-green-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-green-600" />
                )}
                <span className="text-sm font-medium text-green-600">
                  {kpi.change}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Trend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-lg border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Revenue Trend
              </h3>
              <button
                onClick={() => handleExport("Revenue")}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Export
              </button>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#f9fafb",
                    border: "1px solid #e5e7eb",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  fill="#0ea5e9"
                  stroke="#0ea5e9"
                  fillOpacity={0.1}
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="#f59e0b"
                  strokeDasharray="5 5"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Customer Acquisition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-lg border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Customer Acquisition
              </h3>
              <button
                onClick={() => handleExport("Customer Acquisition")}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Export
              </button>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={customerData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#f9fafb",
                    border: "1px solid #e5e7eb",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="newCustomers"
                  fill="#14b8a6"
                  stroke="#14b8a6"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="churnedCustomers"
                  fill="#ef4444"
                  stroke="#ef4444"
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Complaint Resolution Time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-lg border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Resolution Time Distribution
              </h3>
              <button
                onClick={() => handleExport("Resolution Time")}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Export
              </button>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={complaintResolution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="range" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#f9fafb",
                    border: "1px solid #e5e7eb",
                  }}
                />
                <Bar dataKey="count" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Payment Success Rate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-lg border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Payment Success Rate
              </h3>
              <button
                onClick={() => handleExport("Payment Metrics")}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Export
              </button>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={paymentMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#f9fafb",
                    border: "1px solid #e5e7eb",
                  }}
                />
                <Legend />
                <Bar dataKey="successful" fill="#14b8a6" />
                <Bar dataKey="failed" fill="#ef4444" />
                <Bar dataKey="pending" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* System Uptime */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-lg border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                System Uptime
              </h3>
              <button
                onClick={() => handleExport("System Uptime")}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Export
              </button>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={systemUptime}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="period" stroke="#6b7280" />
                <YAxis domain={[99, 100]} stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#f9fafb",
                    border: "1px solid #e5e7eb",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="uptime"
                  stroke="#14b8a6"
                  strokeWidth={3}
                  dot={{ fill: "#14b8a6", r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Complaint Trends */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white rounded-lg border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Complaint Trends by Type
              </h3>
              <button
                onClick={() => handleExport("Complaint Trends")}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Export
              </button>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={complaintTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#f9fafb",
                    border: "1px solid #e5e7eb",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="leakage"
                  stroke="#0ea5e9"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="noWater"
                  stroke="#ef4444"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="billing"
                  stroke="#f59e0b"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="meterFault"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white rounded-lg border border-gray-200 p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Key Insights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm font-medium text-blue-900">
                Revenue Growth
              </p>
              <p className="text-2xl font-bold text-blue-600 mt-2">+12.5%</p>
              <p className="text-xs text-blue-700 mt-2">
                Compared to last period
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm font-medium text-green-900">
                Customer Satisfaction
              </p>
              <p className="text-2xl font-bold text-green-600 mt-2">94.2%</p>
              <p className="text-xs text-green-700 mt-2">
                Based on complaint resolution
              </p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <p className="text-sm font-medium text-purple-900">
                System Reliability
              </p>
              <p className="text-2xl font-bold text-purple-600 mt-2">99.85%</p>
              <p className="text-xs text-purple-700 mt-2">
                Average uptime this month
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdvancedAnalyticsPage;
