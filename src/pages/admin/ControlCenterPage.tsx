import React, { useState } from "react";
import { useSystem } from "../../hooks/useSystem";
import Button from "../../components/Button";
import {
  AlertTriangle,
  Droplet,
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  Zap,
  Activity,
  LogOut,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  mockCustomers,
  mockComplaints,
  mockCustomerBills,
} from "../../mock-data/customer-data";
import { useNavigate } from "react-router-dom";

const ZONES = ["Zone A", "Zone B", "Zone C", "Zone D", "Zone E"];
const COLORS = ["#0ea5e9", "#14b8a6", "#f59e0b", "#ef4444", "#8b5cf6"];

const ControlCenterPage: React.FC = () => {
  const {
    state,
    createOutage,
    resolveOutage,
    updateComplaintStatus,
    generateBill,
    recordPayment,
  } = useSystem(mockCustomers as any);
  const [selectedZone, setSelectedZone] = useState<string>("Zone A");
  const [activeTab, setActiveTab] = useState<
    "overview" | "complaints" | "outages" | "billing"
  >("overview");
  const navigate = useNavigate();
  // Prepare chart data
  const complaintsByType = mockComplaints.reduce((acc: any, complaint: any) => {
    const existing = acc.find((c: any) => c.name === complaint.complaintType);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: complaint.complaintType.replace(/_/g, " "), value: 1 });
    }
    return acc;
  }, []);

  const billsByStatus = mockCustomerBills.reduce((acc: any, bill: any) => {
    const existing = acc.find((b: any) => b.name === bill.status);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: bill.status, value: 1 });
    }
    return acc;
  }, []);

  const zoneDistribution = ZONES.map((zone) => ({
    name: zone,
    customers: Math.floor(Math.random() * 150) + 50,
    active: Math.floor(Math.random() * 120) + 40,
  }));

  const systemMetrics = [
    {
      label: "Total Customers",
      value: mockCustomers.length,
      icon: Users,
      color: "text-blue-600",
    },
    {
      label: "Active Connections",
      value: Math.floor(mockCustomers.length * 0.95),
      icon: Zap,
      color: "text-green-600",
    },
    {
      label: "Pending Complaints",
      value: mockComplaints.filter((c: any) => c.status === "pending").length,
      icon: AlertCircle,
      color: "text-yellow-600",
    },
    {
      label: "Outstanding Bills",
      value: mockCustomerBills.filter((b: any) => b.status !== "paid").length,
      icon: TrendingUp,
      color: "text-red-600",
    },
  ];

  const handleCreateOutage = () => {
    const outage = {
      id: `outage_${Date.now()}`,
      zone: selectedZone,
      reason: "Scheduled maintenance",
      status: "active",
      startTime: new Date().toISOString(),
      estimatedDuration: 2,
      affectedCustomers: Math.floor(Math.random() * 100) + 20,
    };
    createOutage(outage);
    alert(`Outage created in ${selectedZone}`);
  };

  const handleResolveOutage = () => {
    const outage = state.outages.find(
      (o) => o.zone === selectedZone && o.status === "active",
    );
    if (outage) {
      resolveOutage(outage.id);
      alert(`Outage resolved in ${selectedZone}`);
    } else {
      alert(`No active outage in ${selectedZone}`);
    }
  };

  const handleUpdateComplaint = (complaintId: string) => {
    updateComplaintStatus(complaintId, "in_progress");
  };

  const handleGenerateBill = () => {
    const customer =
      mockCustomers[Math.floor(Math.random() * mockCustomers.length)];
    generateBill(customer.id, Math.floor(Math.random() * 500) + 200);
    alert(`Bill generated for ${customer.customerName}`);
  };

  const handleRecordPayment = () => {
    const unpaidBill = mockCustomerBills.find((b: any) => b.status !== "paid");
    if (unpaidBill) {
      recordPayment(unpaidBill.id, unpaidBill.amount);
      alert(`Payment recorded for bill ${unpaidBill.billNumber}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white flex items-center gap-3">
                <Activity className="w-10 h-10 text-cyan-400" />
                Live Operations Control Center
              </h1>
              <p className="text-slate-400 mt-2">
                Real-time utility management dashboard
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-cyan-400">
                {state.systemHealth}%
              </div>
              <p className="text-slate-400 text-sm">System Health</p>
            </div>
            <Button
              variant="danger"
              onClick={() => navigate("/")}
              className="flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {systemMetrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div
                key={idx}
                className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-cyan-500 transition"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-slate-400 text-sm font-medium">
                      {metric.label}
                    </p>
                    <p className="text-4xl font-bold text-white mt-2">
                      {metric.value}
                    </p>
                  </div>
                  <Icon className={`w-8 h-8 ${metric.color}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-700">
          {(["overview", "complaints", "outages", "billing"] as const).map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 font-medium transition ${
                  activeTab === tab
                    ? "text-cyan-400 border-b-2 border-cyan-400"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ),
          )}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Complaints by Type */}
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <h3 className="text-lg font-bold text-white mb-4">
                  Complaints by Type
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={complaintsByType}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {complaintsByType.map((_: any, index: number) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Bills by Status */}
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <h3 className="text-lg font-bold text-white mb-4">
                  Bills by Status
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={billsByStatus}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "1px solid #475569",
                      }}
                    />
                    <Bar dataKey="value" fill="#0ea5e9" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Zone Distribution */}
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <h3 className="text-lg font-bold text-white mb-4">
                  Zone Distribution
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={zoneDistribution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "1px solid #475569",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="customers" fill="#14b8a6" />
                    <Bar dataKey="active" fill="#0ea5e9" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Activity Feed */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-cyan-400" />
                Recent Activity
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {state.notifications.slice(0, 10).map((notif) => (
                  <div
                    key={notif.id}
                    className="bg-slate-700 rounded p-3 border-l-4 border-cyan-400"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-white">
                          {notif.title}
                        </p>
                        <p className="text-slate-300 text-sm">
                          {notif.message}
                        </p>
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          notif.severity === "critical"
                            ? "bg-red-900 text-red-200"
                            : notif.severity === "warning"
                              ? "bg-yellow-900 text-yellow-200"
                              : notif.severity === "success"
                                ? "bg-green-900 text-green-200"
                                : "bg-blue-900 text-blue-200"
                        }`}
                      >
                        {notif.severity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Complaints Tab */}
        {activeTab === "complaints" && (
          <div className="space-y-6">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h3 className="text-lg font-bold text-white mb-4">
                Complaint Queue
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {mockComplaints.slice(0, 8).map((complaint: any) => (
                  <div
                    key={complaint.id}
                    className="bg-slate-700 rounded p-4 border-l-4 border-yellow-400"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-semibold text-white">
                          {complaint.customerName}
                        </p>
                        <p className="text-slate-300 text-sm">
                          {complaint.complaintType.replace(/_/g, " ")}
                        </p>
                        <p className="text-slate-400 text-xs mt-1">
                          {complaint.description}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            complaint.status === "pending"
                              ? "bg-yellow-900 text-yellow-200"
                              : complaint.status === "in_progress"
                                ? "bg-blue-900 text-blue-200"
                                : "bg-green-900 text-green-200"
                          }`}
                        >
                          {complaint.status}
                        </span>
                        {complaint.status === "pending" && (
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => handleUpdateComplaint(complaint.id)}
                          >
                            Assign
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Outages Tab */}
        {activeTab === "outages" && (
          <div className="space-y-6">
            {/* Zone Control */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h3 className="text-lg font-bold text-white mb-4">
                Zone Management
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Select Zone
                  </label>
                  <select
                    value={selectedZone}
                    onChange={(e) => setSelectedZone(e.target.value)}
                    className="w-full bg-slate-700 border border-slate-600 rounded px-4 py-2 text-white"
                  >
                    {ZONES.map((zone) => (
                      <option key={zone} value={zone}>
                        {zone}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-3">
                  <Button
                    variant="primary"
                    onClick={handleCreateOutage}
                    className="flex-1"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    Create Outage
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleResolveOutage}
                    className="flex-1"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Resolve Outage
                  </Button>
                </div>
              </div>
            </div>

            {/* Active Outages */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h3 className="text-lg font-bold text-white mb-4">
                Active Outages
              </h3>
              {state.outages.filter((o) => o.status === "active").length ===
              0 ? (
                <p className="text-slate-400">No active outages</p>
              ) : (
                <div className="space-y-3">
                  {state.outages
                    .filter((o) => o.status === "active")
                    .map((outage) => (
                      <div
                        key={outage.id}
                        className="bg-red-900/20 border border-red-700 rounded p-4"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-semibold text-white">
                              {outage.zone}
                            </p>
                            <p className="text-slate-300 text-sm">
                              {outage.reason}
                            </p>
                            <p className="text-slate-400 text-xs mt-1">
                              Affected: {outage.affectedCustomers} customers |
                              Duration: {outage.estimatedDuration}h
                            </p>
                          </div>
                          <span className="text-xs px-2 py-1 rounded bg-red-900 text-red-200">
                            Active
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Billing Tab */}
        {activeTab === "billing" && (
          <div className="space-y-6">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h3 className="text-lg font-bold text-white mb-4">
                Billing Operations
              </h3>
              <div className="flex gap-3 mb-6">
                <Button
                  variant="primary"
                  onClick={handleGenerateBill}
                  className="flex-1"
                >
                  <Droplet className="w-4 h-4" />
                  Generate Bill
                </Button>
                <Button
                  variant="primary"
                  onClick={handleRecordPayment}
                  className="flex-1"
                >
                  <CheckCircle className="w-4 h-4" />
                  Record Payment
                </Button>
              </div>
            </div>

            {/* Billing Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <h4 className="text-lg font-bold text-white mb-4">
                  Outstanding Bills
                </h4>
                <div className="text-3xl font-bold text-red-400">
                  {
                    mockCustomerBills.filter((b: any) => b.status !== "paid")
                      .length
                  }
                </div>
                <p className="text-slate-400 text-sm mt-2">
                  Total:{" "}
                  {mockCustomerBills
                    .filter((b: any) => b.status !== "paid")
                    .reduce(
                      (sum: number, b: any) => sum + (b.amount - b.paidAmount),
                      0,
                    )
                    .toFixed(2)}{" "}
                  SR
                </p>
              </div>

              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <h4 className="text-lg font-bold text-white mb-4">
                  Recent Payments
                </h4>
                <div className="text-3xl font-bold text-green-400">
                  {state.payments.length}
                </div>
                <p className="text-slate-400 text-sm mt-2">
                  Total:{" "}
                  {state.payments
                    .reduce((sum: number, p: any) => sum + p.amount, 0)
                    .toFixed(2)}{" "}
                  SR
                </p>
              </div>
            </div>

            {/* Recent Bills */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h4 className="text-lg font-bold text-white mb-4">
                Recent Bills
              </h4>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {mockCustomerBills.slice(0, 6).map((bill: any) => (
                  <div
                    key={bill.id}
                    className="flex items-center justify-between bg-slate-700 p-3 rounded"
                  >
                    <div>
                      <p className="text-white font-medium">
                        {bill.billNumber}
                      </p>
                      <p className="text-slate-400 text-sm">
                        {bill.billingPeriod}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold">{bill.amount} SR</p>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          bill.status === "paid"
                            ? "bg-green-900 text-green-200"
                            : bill.status === "pending"
                              ? "bg-yellow-900 text-yellow-200"
                              : "bg-red-900 text-red-200"
                        }`}
                      >
                        {bill.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ControlCenterPage;
