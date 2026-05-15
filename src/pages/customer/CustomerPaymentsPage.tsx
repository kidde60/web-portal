import React from "react";
import { useNavigate } from "react-router-dom";
import { useCustomerAuth } from "../../context/CustomerAuthContext";
import Card from "../../components/Card";
import Button from "../../components/Button";
import { ArrowLeft, AlertCircle, CreditCard } from "lucide-react";
import {
  mockCustomerBills,
  mockCustomerPayments,
} from "../../mock-data/customer-data";

const CustomerPaymentsPage: React.FC = () => {
  const { currentUser, isLoggedIn } = useCustomerAuth();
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
              Please log in to view your payments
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

  // Get customer-specific bills and payments
  const customerBills = mockCustomerBills.filter(
    (b) => b.accountId === currentUser.id,
  );
  const customerPayments = mockCustomerPayments.filter((p) =>
    customerBills.some((b) => b.id === p.billId),
  );

  // Calculate stats
  const totalPaid = customerPayments.reduce((sum, p) => sum + p.amount, 0);
  const totalOutstanding = customerBills
    .filter((b) => b.status !== "paid")
    .reduce((sum, b) => sum + (b.amount - b.paidAmount), 0);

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
          <h1 className="text-3xl font-bold text-gray-900">Payment History</h1>
          <p className="text-gray-600 text-sm mt-1">
            Meter:{" "}
            <span className="font-semibold">{currentUser.meterNumber}</span>
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Paid</p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {totalPaid.toFixed(2)} SR
              </p>
            </div>
          </Card>

          <Card>
            <div>
              <p className="text-gray-600 text-sm font-medium">
                Outstanding Balance
              </p>
              <p
                className={`text-3xl font-bold mt-2 ${totalOutstanding > 0 ? "text-red-600" : "text-green-600"}`}
              >
                {totalOutstanding.toFixed(2)} SR
              </p>
            </div>
          </Card>

          <Card>
            <div>
              <p className="text-gray-600 text-sm font-medium">
                Total Transactions
              </p>
              <p className="text-3xl font-bold text-primary-600 mt-2">
                {customerPayments.length}
              </p>
            </div>
          </Card>
        </div>

        {/* Payment Methods Info */}
        <Card className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Payment Methods
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <CreditCard className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Credit/Debit Card
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Pay online using your card
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <CreditCard className="w-6 h-6 text-secondary-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Bank Transfer</h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Transfer directly from your bank
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Payment History */}
        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Payment Transactions
          </h2>

          {customerPayments.length === 0 ? (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-6">
                No payment transactions found
              </p>
              <Button
                variant="primary"
                onClick={() => navigate("/customer-bills")}
              >
                View Bills
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">
                      Transaction ID
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">
                      Bill
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">
                      Date
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">
                      Method
                    </th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-900">
                      Amount
                    </th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-900">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {customerPayments.map((payment) => {
                    const bill = customerBills.find(
                      (b) => b.id === payment.billId,
                    );
                    return (
                      <tr
                        key={payment.id}
                        className="border-b border-gray-200 hover:bg-gray-50"
                      >
                        <td className="py-4 px-4 font-semibold text-gray-900">
                          {payment.transactionId}
                        </td>
                        <td className="py-4 px-4 text-gray-600">
                          {bill?.billNumber || "N/A"}
                        </td>
                        <td className="py-4 px-4 text-gray-600">
                          {new Date(payment.paymentDate).toLocaleDateString()}
                        </td>
                        <td className="py-4 px-4 text-gray-600 capitalize">
                          {payment.paymentMethod.replace(/_/g, " ")}
                        </td>
                        <td className="py-4 px-4 text-right font-semibold text-green-600">
                          {payment.amount.toFixed(2)} SR
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            {payment.status.charAt(0).toUpperCase() +
                              payment.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        {/* Make Payment CTA */}
        {totalOutstanding > 0 && (
          <div className="mt-8 bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-200 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Outstanding Balance
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  You have {totalOutstanding.toFixed(2)} SR to pay
                </p>
              </div>
              <Button
                variant="primary"
                onClick={() => alert("Payment gateway would open here (Mock)")}
              >
                Make Payment Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerPaymentsPage;
