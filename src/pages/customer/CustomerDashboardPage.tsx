import React from "react";
import { useNavigate } from "react-router-dom";
import { useCustomerAuth } from "../../context/CustomerAuthContext";
import Card from "../../components/Card";
import Button from "../../components/Button";
import {
  LogOut,
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
} from "lucide-react";
import {
  mockCustomerBills,
  mockComplaints,
} from "../../mock-data/customer-data";

const CustomerDashboardPage: React.FC = () => {
  const { currentUser, logout, isLoggedIn } = useCustomerAuth();
  const navigate = useNavigate();

  if (!isLoggedIn || !currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Access Denied
            </h2>
            <p className="text-gray-600 mb-6">
              Please log in to access the customer portal
            </p>
            <Button
              variant="primary"
              onClick={() => navigate("/customer-login")}
            >
              Go to Login
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // Get customer-specific data
  const customerBills = mockCustomerBills.filter(
    (b) => b.accountId === currentUser.id,
  );
  const customerComplaints = mockComplaints.filter(
    (c) => c.meterNumber === currentUser.meterNumber,
  );

  // Calculate stats
  const totalOutstanding = customerBills
    .filter((b) => b.status !== "paid")
    .reduce((sum, b) => sum + (b.amount - b.paidAmount), 0);

  const pendingComplaints = customerComplaints.filter(
    (c) => c.status === "pending",
  ).length;
  const inProgressComplaints = customerComplaints.filter(
    (c) => c.status === "in_progress",
  ).length;
  const resolvedComplaints = customerComplaints.filter(
    (c) => c.status === "resolved",
  ).length;

  const handleLogout = () => {
    logout();
    navigate("/customer-login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Customer Portal
              </h1>
              <p className="text-gray-600 text-sm mt-1">
                Logged in as:{" "}
                <span className="font-semibold">{currentUser.meterNumber}</span>
              </p>
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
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
        {/* Account Summary Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Account Card */}
          <Card>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">
                  Account Number
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {currentUser.accountNumber}
                </p>
              </div>
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <span className="text-primary-600 font-bold">A</span>
              </div>
            </div>
          </Card>

          {/* Meter Number Card */}
          <Card>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">
                  Meter Number
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {currentUser.meterNumber}
                </p>
              </div>
              <div className="w-10 h-10 bg-secondary-100 rounded-lg flex items-center justify-center">
                <span className="text-secondary-600 font-bold">M</span>
              </div>
            </div>
          </Card>

          {/* Outstanding Balance Card */}
          <Card>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">
                  Outstanding Balance
                </p>
                <p
                  className={`text-2xl font-bold mt-1 ${totalOutstanding > 0 ? "text-red-600" : "text-green-600"}`}
                >
                  {totalOutstanding > 0 ? "+" : ""}
                  {totalOutstanding.toFixed(2)} SR
                </p>
              </div>
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${totalOutstanding > 0 ? "bg-red-100" : "bg-green-100"}`}
              >
                <TrendingUp
                  className={`w-5 h-5 ${totalOutstanding > 0 ? "text-red-600" : "text-green-600"}`}
                />
              </div>
            </div>
          </Card>

          {/* Account Status Card */}
          <Card>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">
                  Account Status
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div
                    className={`w-3 h-3 rounded-full ${currentUser.status === "active" ? "bg-green-500" : "bg-yellow-500"}`}
                  ></div>
                  <p className="text-lg font-bold text-gray-900 capitalize">
                    {currentUser.status}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button
              variant="primary"
              fullWidth
              onClick={() => navigate("/customer-bills")}
            >
              View Bills
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={() => navigate("/customer-payments")}
            >
              Payment History
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={() => navigate("/customer-complaints")}
            >
              My Complaints
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={() => navigate("/customer-usage")}
            >
              Water Usage
            </Button>
          </div>
        </div>

        {/* Complaints Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">
                  Pending Complaints
                </p>
                <p className="text-3xl font-bold text-yellow-600 mt-2">
                  {pendingComplaints}
                </p>
              </div>
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </Card>

          <Card>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">In Progress</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">
                  {inProgressComplaints}
                </p>
              </div>
              <AlertCircle className="w-8 h-8 text-blue-600" />
            </div>
          </Card>

          <Card>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Resolved</p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  {resolvedComplaints}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </Card>
        </div>

        {/* Recent Complaints */}
        {customerComplaints.length > 0 && (
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                Recent Complaints
              </h3>
              <Button
                variant="outline"
                onClick={() => navigate("/customer-complaints")}
              >
                View All
              </Button>
            </div>

            <div className="space-y-4">
              {customerComplaints.slice(0, 3).map((complaint) => (
                <div
                  key={complaint.id}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-gray-900 capitalize">
                          {complaint.complaintType.replace(/_/g, " ")}
                        </h4>
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            complaint.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : complaint.status === "in_progress"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-green-100 text-green-800"
                          }`}
                        >
                          {complaint.status.replace(/_/g, " ")}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">
                        {complaint.description}
                      </p>
                      <p className="text-gray-500 text-xs mt-2">
                        Created:{" "}
                        {new Date(complaint.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Submit Complaint CTA */}
        <div className="mt-8 bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                Have a complaint?
              </h3>
              <p className="text-gray-600 text-sm mt-1">
                Submit a new complaint and we'll get back to you within 24 hours
              </p>
            </div>
            <Button
              variant="primary"
              onClick={() => navigate("/customer-complaints")}
            >
              Submit Complaint
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboardPage;
