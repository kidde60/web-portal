import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCustomerAuth } from "../../context/CustomerAuthContext";
import Card from "../../components/Card";
import Button from "../../components/Button";
import { ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";

const COMPLAINT_TYPES = [
  { value: "water_leakage", label: "Water Leakage" },
  { value: "no_water_supply", label: "No Water Supply" },
  { value: "billing_issue", label: "Billing Issue" },
  { value: "meter_fault", label: "Meter Fault" },
  { value: "pipe_burst", label: "Pipe Burst" },
  { value: "low_pressure", label: "Low Pressure" },
];

interface ComplaintForm {
  meterNumber: string;
  customerName: string;
  phone: string;
  complaintType: string;
  description: string;
}

const SubmitComplaintPage: React.FC = () => {
  const { currentUser, isLoggedIn } = useCustomerAuth();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<ComplaintForm>({
    meterNumber: currentUser?.meterNumber || "",
    customerName: currentUser?.customerName || "",
    phone: currentUser?.phone || "",
    complaintType: "",
    description: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Validation
    if (!formData.meterNumber.trim()) {
      setError("Meter number is required");
      setLoading(false);
      return;
    }

    if (!formData.customerName.trim()) {
      setError("Customer name is required");
      setLoading(false);
      return;
    }

    if (!formData.phone.trim()) {
      setError("Phone number is required");
      setLoading(false);
      return;
    }

    if (!formData.complaintType) {
      setError("Please select a complaint type");
      setLoading(false);
      return;
    }

    if (!formData.description.trim()) {
      setError("Please describe your complaint");
      setLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      // In a real app, this would send to backend
      console.log("Complaint submitted:", formData);
      setSubmitted(true);
      setLoading(false);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md">
          <div className="text-center">
            <div className="inline-block bg-green-100 rounded-full p-4 mb-4">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Complaint Submitted</h2>
            <p className="text-gray-600 mb-2">Thank you for reporting this issue.</p>
            <p className="text-gray-600 mb-6">
              We will review your complaint and get back to you within 24 hours.
            </p>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm font-medium text-blue-900 mb-2">Complaint Details:</p>
              <div className="text-sm text-blue-800 space-y-1">
                <p>
                  <span className="font-medium">Meter:</span> {formData.meterNumber}
                </p>
                <p>
                  <span className="font-medium">Type:</span> {COMPLAINT_TYPES.find((t) => t.value === formData.complaintType)?.label}
                </p>
                <p>
                  <span className="font-medium">Status:</span> Pending Review
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {isLoggedIn ? (
                <>
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={() => navigate("/customer-complaints")}
                  >
                    View My Complaints
                  </Button>
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => navigate("/customer-dashboard")}
                  >
                    Back to Dashboard
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={() => navigate("/customer-login")}
                  >
                    Login to Track Complaint
                  </Button>
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => navigate("/")}
                  >
                    Back to Home
                  </Button>
                </>
              )}
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Button
            variant="outline"
            onClick={() => navigate(isLoggedIn ? "/customer-dashboard" : "/")}
            className="flex items-center gap-2 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <h1 className="text-3xl font-bold text-gray-900">Submit a Complaint</h1>
          <p className="text-gray-600 text-sm mt-2">
            {isLoggedIn
              ? "Report an issue with your water service"
              : "Report an issue with your water service (No login required)"}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-800 font-medium">Validation Error</p>
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              </div>
            )}

            {/* Meter Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Meter Number <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="meterNumber"
                placeholder="e.g., MTR-88921"
                value={formData.meterNumber}
                onChange={handleInputChange}
                disabled={isLoggedIn}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition disabled:bg-gray-100"
              />
              <p className="text-gray-500 text-xs mt-1">
                Your meter number is printed on your water bill
              </p>
            </div>

            {/* Customer Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="customerName"
                placeholder="Your full name"
                value={formData.customerName}
                onChange={handleInputChange}
                disabled={isLoggedIn}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition disabled:bg-gray-100"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="+966501234567"
                value={formData.phone}
                onChange={handleInputChange}
                disabled={isLoggedIn}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition disabled:bg-gray-100"
              />
            </div>

            {/* Complaint Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Complaint Type <span className="text-red-600">*</span>
              </label>
              <select
                name="complaintType"
                value={formData.complaintType}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
              >
                <option value="">Select a complaint type</option>
                {COMPLAINT_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description <span className="text-red-600">*</span>
              </label>
              <textarea
                name="description"
                placeholder="Please describe your complaint in detail..."
                value={formData.description}
                onChange={handleInputChange}
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition resize-none"
              />
              <p className="text-gray-500 text-xs mt-1">
                Provide as much detail as possible to help us resolve your issue quickly
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button
                variant="primary"
                type="submit"
                disabled={loading}
                fullWidth
              >
                {loading ? "Submitting..." : "Submit Complaint"}
              </Button>
              <Button
                variant="outline"
                type="button"
                onClick={() => navigate(isLoggedIn ? "/customer-dashboard" : "/")}
              >
                Cancel
              </Button>
            </div>
          </form>

          {/* Info Box */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm font-medium text-blue-900 mb-2">What happens next?</p>
            <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
              <li>Your complaint will be reviewed by our team</li>
              <li>We will contact you within 24 hours</li>
              <li>You can track the status of your complaint in your account</li>
              <li>For emergencies, call our hotline: +966-1-4444-0000</li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SubmitComplaintPage;
