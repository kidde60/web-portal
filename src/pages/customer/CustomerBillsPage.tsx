import React from "react";
import { useNavigate } from "react-router-dom";
import { useCustomerAuth } from "../../context/CustomerAuthContext";
import Card from "../../components/Card";
import Button from "../../components/Button";
import { ArrowLeft, Download, AlertCircle } from "lucide-react";
import { mockCustomerBills } from "../../mock-data/customer-data";

const CustomerBillsPage: React.FC = () => {
  const { currentUser, isLoggedIn } = useCustomerAuth();
  const navigate = useNavigate();

  if (!isLoggedIn || !currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
            <p className="text-gray-600 mb-6">Please log in to view your bills</p>
            <Button variant="primary" onClick={() => navigate("/customer-login")}>
              Go to Login
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // Get customer-specific bills
  const customerBills = mockCustomerBills.filter((b) => b.accountId === currentUser.id);

  // Calculate totals
  const totalBilled = customerBills.reduce((sum, b) => sum + b.amount, 0);
  const totalPaid = customerBills.reduce((sum, b) => sum + b.paidAmount, 0);
  const totalOutstanding = totalBilled - totalPaid;

  const handleDownloadInvoice = (billNumber: string) => {
    // Simulate invoice download
    alert(`Invoice ${billNumber} download initiated. (Mock)`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "overdue":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4 mb-4">
            <Button
              variant="outline"
              onClick={() => navigate("/customer-dashboard")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">My Bills</h1>
          <p className="text-gray-600 text-sm mt-1">
            Meter: <span className="font-semibold">{currentUser.meterNumber}</span>
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Billed</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{totalBilled.toFixed(2)} SR</p>
            </div>
          </Card>

          <Card>
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Paid</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{totalPaid.toFixed(2)} SR</p>
            </div>
          </Card>

          <Card>
            <div>
              <p className="text-gray-600 text-sm font-medium">Outstanding Balance</p>
              <p className={`text-3xl font-bold mt-2 ${totalOutstanding > 0 ? "text-red-600" : "text-green-600"}`}>
                {totalOutstanding.toFixed(2)} SR
              </p>
            </div>
          </Card>
        </div>

        {/* Bills Table */}
        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-6">Bill History</h2>

          {customerBills.length === 0 ? (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No bills found for this account</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Bill Number</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Period</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Due Date</th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-900">Amount</th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-900">Paid</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-900">Status</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-900">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {customerBills.map((bill) => (
                    <tr key={bill.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-4 px-4 font-semibold text-gray-900">{bill.billNumber}</td>
                      <td className="py-4 px-4 text-gray-600">{bill.billingPeriod}</td>
                      <td className="py-4 px-4 text-gray-600">
                        {new Date(bill.dueDate).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-4 text-right font-semibold text-gray-900">
                        {bill.amount.toFixed(2)} SR
                      </td>
                      <td className="py-4 px-4 text-right font-semibold text-green-600">
                        {bill.paidAmount.toFixed(2)} SR
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(bill.status)}`}>
                          {bill.status.charAt(0).toUpperCase() + bill.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => handleDownloadInvoice(bill.billNumber)}
                          className="text-primary-600 hover:text-primary-700 font-medium flex items-center justify-center gap-1"
                        >
                          <Download className="w-4 h-4" />
                          <span className="text-sm">Download</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        {/* Payment CTA */}
        {totalOutstanding > 0 && (
          <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Outstanding Balance</h3>
                <p className="text-gray-600 text-sm mt-1">
                  You have an outstanding balance of {totalOutstanding.toFixed(2)} SR
                </p>
              </div>
              <Button
                variant="primary"
                onClick={() => navigate("/customer-payments")}
              >
                Make Payment
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerBillsPage;
