import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import Card from "../../components/Card";
import Button from "../../components/Button";
import { useToastContext } from "../../context/ToastContext";

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { success, error } = useToastContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!email || !password) {
      setFormError("Please fill in all fields");
      error("Validation Error", "Please fill in all fields");
      return;
    }

    if (!email.includes("@")) {
      setFormError("Please enter a valid email");
      error("Invalid Email", "Please enter a valid email address");
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Mock authentication - accept any valid email/password
      if (email && password.length >= 6) {
        success("Login Successful", `Welcome back, ${email.split("@")[0]}!`);

        // Store admin session
        localStorage.setItem(
          "adminSession",
          JSON.stringify({
            email,
            loginTime: new Date().toISOString(),
          }),
        );

        // Redirect to admin control center
        setTimeout(() => {
          navigate("/admin/control-center");
        }, 500);
      } else {
        setFormError("Invalid credentials");
        error("Login Failed", "Invalid email or password");
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 to-secondary-600 p-4">
      <Card className="w-full max-w-md">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Admin Login</h1>
          <p className="text-gray-600 text-sm mt-1">
            Sign in to access the control center
          </p>
        </div>

        {formError && (
          <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-3 flex gap-2">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <p className="text-sm text-red-700">{formError}</p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@borwater.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <Button variant="primary" fullWidth disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="mt-6 space-y-4">
          <div className="text-center space-y-2">
            <p className="text-gray-600 text-sm">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-primary-600 font-semibold hover:text-primary-700"
              >
                Register
              </Link>
            </p>
            <p>
              <Link
                to="/forgot-password"
                className="text-primary-600 font-semibold hover:text-primary-700 text-sm"
              >
                Forgot password?
              </Link>
            </p>
          </div>

          {/* Sample Credentials */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-xs font-semibold text-blue-900 mb-2">
              📋 Sample Admin Credentials:
            </p>
            <div className="space-y-1 text-xs text-blue-800">
              <p>
                <strong>Email:</strong> admin@borwater.com
              </p>
              <p>
                <strong>Password:</strong> password123
              </p>
              <p className="text-blue-700 mt-2">
                Or use any email with password (min 6 chars)
              </p>
            </div>
          </div>

          {/* Back to Home */}
          <Link to="/" className="block">
            <Button variant="outline" fullWidth size="sm">
              ← Back to Home
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default LoginPage;
