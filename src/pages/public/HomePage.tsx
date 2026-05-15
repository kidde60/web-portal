import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Droplet,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Shield,
} from "lucide-react";
import Button from "../../components/Button";
import Card from "../../components/Card";
import { mockDashboardStats, mockNewsItems } from "../../mock-data";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-600 text-white py-12 sm:py-16 md:py-24 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -ml-48 -mb-48"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
                Smart Water Management for Modern Communities
              </h1>
              <p className="text-base sm:text-lg text-gray-100 mb-6 sm:mb-8 leading-relaxed">
                BOR Water Utility delivers reliable, sustainable water services
                with cutting-edge technology and customer-first solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link to="/customer-login" className="flex-1 sm:flex-none">
                  <Button variant="primary" size="lg" fullWidth>
                    Customer Portal
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/request-connection" className="flex-1 sm:flex-none">
                  <Button
                    variant="outline"
                    size="lg"
                    className="bg-white text-primary-600 hover:bg-gray-50"
                    fullWidth
                  >
                    Request Connection
                  </Button>
                </Link>
              </div>
            </motion.div>
            <motion.div
              className="hidden md:block"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur border border-white/20">
                <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">
                  Why Choose BOR?
                </h3>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <CheckCircle className="w-5 sm:w-6 h-5 sm:h-6 flex-shrink-0" />
                    <span className="text-sm sm:text-base">
                      24/7 Customer Support
                    </span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <CheckCircle className="w-5 sm:w-6 h-5 sm:h-6 flex-shrink-0" />
                    <span className="text-sm sm:text-base">
                      Real-time Water Monitoring
                    </span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <CheckCircle className="w-5 sm:w-6 h-5 sm:h-6 flex-shrink-0" />
                    <span className="text-sm sm:text-base">
                      Online Bill Payment
                    </span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <CheckCircle className="w-5 sm:w-6 h-5 sm:h-6 flex-shrink-0" />
                    <span className="text-sm sm:text-base">
                      Smart Meter Technology
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-12">
            By The Numbers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            <Card>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">
                  {(mockDashboardStats.totalCustomers / 1000).toFixed(1)}K+
                </div>
                <p className="text-sm sm:text-base text-gray-600">
                  Active Customers
                </p>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-secondary-600 mb-2">
                  {mockDashboardStats.systemEfficiency.toFixed(1)}%
                </div>
                <p className="text-sm sm:text-base text-gray-600">
                  System Efficiency
                </p>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">
                  {mockDashboardStats.waterProduction}K
                </div>
                <p className="text-sm sm:text-base text-gray-600">
                  Daily Production (m³)
                </p>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-secondary-600 mb-2">
                  {mockDashboardStats.operationalAssets}
                </div>
                <p className="text-sm sm:text-base text-gray-600">
                  Operational Assets
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4">
              Our Services
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-2">
              Comprehensive water management solutions tailored for your needs
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: Droplet,
                title: "Water Supply",
                desc: "Reliable 24/7 water supply with quality assurance and consistent pressure",
                color: "primary",
              },
              {
                icon: TrendingUp,
                title: "Smart Metering",
                desc: "Advanced meter technology for accurate billing and consumption tracking",
                color: "secondary",
              },
              {
                icon: Shield,
                title: "Emergency Response",
                desc: "Rapid response team available 24/7 for water emergencies",
                color: "primary",
              },
            ].map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card hover className="h-full">
                    <div className="flex flex-col sm:flex-row md:flex-col items-start gap-3 sm:gap-4">
                      <div
                        className={`w-12 sm:w-14 h-12 sm:h-14 bg-${service.color}-100 rounded-lg flex items-center justify-center flex-shrink-0`}
                      >
                        <Icon
                          className={`w-6 sm:w-7 h-6 sm:h-7 text-${service.color}-600`}
                        />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold mb-2">
                          {service.title}
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                          {service.desc}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-12">
            Latest Updates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {mockNewsItems.slice(0, 3).map((news) => (
              <Card key={news.id} hover>
                <div className="mb-3 sm:mb-4">
                  <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs sm:text-sm font-medium">
                    {news.category}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2">
                  {news.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 line-clamp-2">
                  {news.content}
                </p>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs sm:text-sm text-gray-500">
                  <span>
                    {new Date(news.publishedDate).toLocaleDateString()}
                  </span>
                  <span>{news.author}</span>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8 sm:mt-10">
            <Link to="/news">
              <Button variant="outline" size="sm" className="sm:size-md">
                View All News
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-12 sm:py-16 md:py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">
              Ready to Manage Your Account?
            </h2>
            <p className="text-base sm:text-lg text-gray-100 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed px-2">
              Access your water account, pay bills online, track usage, and
              manage your service preferences all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link to="/login" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" fullWidth>
                  Admin Login
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/customer-login" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-white text-primary-600 hover:bg-gray-50"
                  fullWidth
                >
                  Customer Login
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
