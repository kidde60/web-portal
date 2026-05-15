import React, { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle, Droplet } from "lucide-react";
import Card from "../../components/Card";
import Button from "../../components/Button";
import { useToastContext } from "../../context/ToastContext";

interface ConnectionRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  propertyType: string;
  estimatedUsage: string;
  status: "submitted" | "approved" | "rejected";
  submittedAt: string;
}

const RequestConnectionPage: React.FC = () => {
  const { success, warning, info } = useToastContext();
  const [step, setStep] = useState<"form" | "success">("form");
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    propertyType: "residential",
    estimatedUsage: "low",
    agreeTerms: false,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      warning("Required Field", "Please enter your name");
      return false;
    }
    if (!formData.email.includes("@")) {
      warning("Invalid Email", "Please enter a valid email address");
      return false;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      warning("Invalid Phone", "Please enter a valid phone number");
      return false;
    }
    if (!formData.address.trim()) {
      warning("Required Field", "Please enter your address");
      return false;
    }
    if (!formData.agreeTerms) {
      warning("Terms Required", "Please agree to the terms and conditions");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    info("Processing", "Submitting your connection request...");

    // Simulate API call
    setTimeout(() => {
      const request: ConnectionRequest = {
        id: `conn_${Date.now()}`,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        propertyType: formData.propertyType,
        estimatedUsage: formData.estimatedUsage,
        status: "submitted",
        submittedAt: new Date().toISOString(),
      };

      // Store in localStorage
      const requests = JSON.parse(
        localStorage.getItem("connectionRequests") || "[]",
      );
      requests.push(request);
      localStorage.setItem("connectionRequests", JSON.stringify(requests));

      success(
        "Request Submitted",
        "Your connection request has been submitted successfully!",
      );
      setStep("success");
      setLoading(false);
    }, 1500);
  };

  if (step === "success") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-600 to-secondary-600 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <Card className="w-full max-w-md text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
              className="flex justify-center mb-6"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </motion.div>

            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Request Submitted!
            </h2>
            <p className="text-gray-600 mb-6">
              Thank you for requesting a water connection. Our team will review
              your request and contact you within 2-3 business days.
            </p>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm text-blue-900">
                <strong>Reference ID:</strong>{" "}
                {`conn_${Date.now()}`.slice(0, 15)}
              </p>
              <p className="text-sm text-blue-900 mt-2">
                <strong>Email:</strong> {formData.email}
              </p>
              <p className="text-sm text-blue-900 mt-2">
                <strong>Phone:</strong> {formData.phone}
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-gray-600">
                You can track your request status using the reference ID above.
              </p>
              <Button
                variant="primary"
                fullWidth
                onClick={() => {
                  setStep("form");
                  setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    address: "",
                    propertyType: "residential",
                    estimatedUsage: "low",
                    agreeTerms: false,
                  });
                }}
              >
                Submit Another Request
              </Button>
              <Button
                variant="outline"
                fullWidth
                onClick={() => (window.location.href = "/")}
              >
                ← Back to Home
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 to-secondary-600 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
              <Droplet className="w-8 h-8 text-primary-600" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Request Water Connection
          </h1>
          <p className="text-primary-100">
            Fill out the form below to request a new water connection
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-8">
            {formError && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{formError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Personal Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+966 50 1234567"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Address *
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Street address, building number, etc."
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
              </div>

              {/* Property Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Property Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Property Type *
                    </label>
                    <select
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="industrial">Industrial</option>
                      <option value="agricultural">Agricultural</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Estimated Usage *
                    </label>
                    <select
                      name="estimatedUsage"
                      value={formData.estimatedUsage}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="low">Low (0-50 m³/month)</option>
                      <option value="medium">Medium (50-200 m³/month)</option>
                      <option value="high">High (200+ m³/month)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Terms */}
              <div className="bg-gray-50 rounded-lg p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    className="mt-1 w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700">
                    I agree to the terms and conditions and understand that my
                    connection request will be reviewed by BOR Water Utility. I
                    also agree to provide accurate information.
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <div className="flex gap-3">
                <Button
                  variant="primary"
                  fullWidth
                  disabled={loading}
                  size="lg"
                >
                  {loading ? "Submitting..." : "Submit Connection Request"}
                </Button>
              </div>
            </form>

            {/* Back to Home Button */}
            <div className="mt-4">
              <Button
                variant="outline"
                fullWidth
                onClick={() => (window.location.href = "/")}
              >
                ← Back to Home
              </Button>
            </div>

            <p className="text-xs text-gray-500 text-center mt-4">
              * Required fields. Your information will be kept confidential and
              used only for processing your connection request.
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default RequestConnectionPage;
