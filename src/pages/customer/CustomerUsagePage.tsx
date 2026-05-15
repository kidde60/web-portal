import React from "react";
import { useNavigate } from "react-router-dom";
import { useCustomerAuth } from "../../context/CustomerAuthContext";
import Card from "../../components/Card";
import Button from "../../components/Button";
import { ArrowLeft, AlertCircle, TrendingUp, TrendingDown } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { mockWaterUsageData } from "../../mock-data/customer-data";

const CustomerUsagePage: React.FC = () => {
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
              Please log in to view your water usage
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

  // Calculate statistics
  const totalConsumption = mockWaterUsageData.reduce(
    (sum, d) => sum + d.consumption,
    0,
  );
  const averageConsumption = (
    totalConsumption / mockWaterUsageData.length
  ).toFixed(2);
  const maxConsumption = Math.max(
    ...mockWaterUsageData.map((d) => d.consumption),
  );

  // Calculate trend
  const recentAvg =
    mockWaterUsageData.slice(-7).reduce((sum, d) => sum + d.consumption, 0) / 7;
  const previousAvg =
    mockWaterUsageData
      .slice(-14, -7)
      .reduce((sum, d) => sum + d.consumption, 0) / 7;
  const trend = recentAvg > previousAvg ? "up" : "down";
  const trendPercent = (
    ((recentAvg - previousAvg) / previousAvg) *
    100
  ).toFixed(1);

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
          <h1 className="text-3xl font-bold text-gray-900">Water Usage</h1>
          <p className="text-gray-600 text-sm mt-1">
            Meter:{" "}
            <span className="font-semibold">{currentUser.meterNumber}</span>
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <div>
              <p className="text-gray-600 text-sm font-medium">
                Total Consumption
              </p>
              <p className="text-3xl font-bold text-primary-600 mt-2">
                {totalConsumption} m³
              </p>
              <p className="text-gray-500 text-xs mt-2">Last 15 days</p>
            </div>
          </Card>

          <Card>
            <div>
              <p className="text-gray-600 text-sm font-medium">Average Daily</p>
              <p className="text-3xl font-bold text-secondary-600 mt-2">
                {averageConsumption} m³
              </p>
              <p className="text-gray-500 text-xs mt-2">Per day</p>
            </div>
          </Card>

          <Card>
            <div>
              <p className="text-gray-600 text-sm font-medium">Peak Usage</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">
                {maxConsumption} m³
              </p>
              <p className="text-gray-500 text-xs mt-2">Highest day</p>
            </div>
          </Card>

          <Card>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Trend</p>
                <p
                  className={`text-3xl font-bold mt-2 ${trend === "up" ? "text-red-600" : "text-green-600"}`}
                >
                  {trendPercent}%
                </p>
                <p className="text-gray-500 text-xs mt-2">vs last week</p>
              </div>
              {trend === "up" ? (
                <TrendingUp className="w-8 h-8 text-red-600" />
              ) : (
                <TrendingDown className="w-8 h-8 text-green-600" />
              )}
            </div>
          </Card>
        </div>

        {/* Daily Consumption Chart */}
        <Card className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Daily Consumption Trend
          </h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={mockWaterUsageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="consumption"
                stroke="#0ea5e9"
                strokeWidth={2}
                name="Daily Consumption (m³)"
                dot={{ fill: "#0ea5e9", r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="average"
                stroke="#14b8a6"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Average (m³)"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Consumption Comparison */}
        <Card className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Consumption by Day
          </h2>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={mockWaterUsageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="consumption"
                fill="#0ea5e9"
                name="Consumption (m³)"
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Tips and Recommendations */}
        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Water Conservation Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">
                💧 Reduce Consumption
              </h3>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li>Fix leaking taps promptly</li>
                <li>Take shorter showers</li>
                <li>Use water-efficient appliances</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">
                📊 Monitor Usage
              </h3>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li>Check meter readings regularly</li>
                <li>Compare with previous months</li>
                <li>Report unusual spikes</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">
                🌱 Outdoor Watering
              </h3>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li>Water gardens early morning</li>
                <li>Use drip irrigation systems</li>
                <li>Avoid watering during peak hours</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">
                🔧 Maintenance
              </h3>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li>Schedule regular inspections</li>
                <li>Maintain pipes and fixtures</li>
                <li>Report leaks immediately</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CustomerUsagePage;
