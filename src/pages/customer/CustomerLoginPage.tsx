import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCustomerAuth } from "../../context/CustomerAuthContext";
import Card from "../../components/Card";
import Button from "../../components/Button";
import { AlertCircle } from "lucide-react";

const CustomerLoginPage: React.FC = () => {
  const [meterNumber, setMeterNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login, error } = useCustomerAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const success = login(meterNumber.trim());
      if (success) {
        navigate("/customer-dashboard");
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 to-secondary-600 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block bg-white rounded-full p-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">BOR</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            BOR Water Utility
          </h1>
          <p className="text-primary-100">Customer Portal Login</p>
        </div>

        {/* Login Card */}
        <Card className="shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-800 font-medium">Login Failed</p>
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              </div>
            )}

            {/* Meter Number Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Meter Number
              </label>
              <input
                type="text"
                placeholder="e.g., MTR-88921"
                value={meterNumber}
                onChange={(e) => setMeterNumber(e.target.value.toUpperCase())}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                disabled={loading}
              />
              <p className="text-gray-500 text-xs mt-2">
                Your meter number is printed on your water bill
              </p>
            </div>

            {/* Login Button */}
            <Button
              variant="primary"
              fullWidth
              disabled={!meterNumber.trim() || loading}
              type="submit"
            >
              {loading ? "Logging in..." : "Login to Portal"}
            </Button>

            {/* Demo Credentials */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm font-medium text-blue-900 mb-2">
                Demo Credentials:
              </p>
              <div className="space-y-1 text-xs text-blue-800">
                <p>• MTR-88921 (Ahmed Hassan)</p>
                <p>• MTR-88922 (Fatima Al-Rashid)</p>
                <p>• MTR-88923 (Mohammed Al-Dosari)</p>
              </div>
            </div>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or</span>
            </div>
          </div>

          {/* Public Complaint Link */}
          <div className="text-center space-y-2">
            <p className="text-gray-600 text-sm">
              Don't have an account? Submit a complaint without logging in
            </p>
            <Button
              variant="outline"
              fullWidth
              onClick={() => navigate("/submit-complaint")}
            >
              Submit Public Complaint
            </Button>
            {/* Back to Home */}

            <Button
              onClick={() => navigate("/")}
              variant="outline"
              fullWidth
              size="sm"
            >
              ← Back to Home
            </Button>
          </div>
        </Card>

        {/* Footer Info */}
        <div className="mt-8 text-center text-primary-100 text-sm">
          <p>Need help? Contact us at support@borwater.com</p>
          <p className="mt-2">Available 24/7 for emergencies</p>
        </div>
      </div>
    </div>
  );
};

export default CustomerLoginPage;
