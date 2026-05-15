import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CustomerAuthProvider } from "./context/CustomerAuthContext";
import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";
import AdminReportsPage from "./pages/admin/AdminReportsPage";
import AnalyticsPage from "./pages/admin/AnalyticsPage";
import AssetManagementPage from "./pages/admin/AssetManagementPage";
import AdvancedAnalyticsPage from "./pages/admin/AdvancedAnalyticsPage";
import ControlCenterPage from "./pages/admin/ControlCenterPage";
import MaintenanceSchedulerPage from "./pages/admin/MaintenanceSchedulerPage";
import CustomerManagementPage from "./pages/admin/CustomerManagementPage";
import DashboardPage from "./pages/admin/DashboardPage";
import IntegrationsPage from "./pages/admin/IntegrationsPage";
import NotificationsPage from "./pages/admin/NotificationsPage";
import SettingsPage from "./pages/admin/SettingsPage";
import WaterOperationsPage from "./pages/admin/WaterOperationsPage";
import WorkflowCenterPage from "./pages/admin/WorkflowCenterPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import AboutPage from "./pages/public/AboutPage";
import BillingPage from "./pages/public/BillingPage";
import ContactPage from "./pages/public/ContactPage";
import CustomerPortalPage from "./pages/public/CustomerPortalPage";
import FAQPage from "./pages/public/FAQPage";
import HomePage from "./pages/public/HomePage";
import NewsPage from "./pages/public/NewsPage";
import PaymentsPage from "./pages/public/PaymentsPage";
import ReportsPage from "./pages/public/ReportsPage";
import RequestConnectionPage from "./pages/public/RequestConnectionPage";
import ServicesPage from "./pages/public/ServicesPage";
import CustomerLoginPage from "./pages/customer/CustomerLoginPage";
import CustomerDashboardPage from "./pages/customer/CustomerDashboardPage";
import CustomerBillsPage from "./pages/customer/CustomerBillsPage";
import CustomerPaymentsPage from "./pages/customer/CustomerPaymentsPage";
import CustomerComplaintsPage from "./pages/customer/CustomerComplaintsPage";
import CustomerUsagePage from "./pages/customer/CustomerUsagePage";
import SubmitComplaintPage from "./pages/customer/SubmitComplaintPage";
import { ToastProvider } from "./context/ToastContext";

function App() {
  return (
    <ToastProvider>
      <CustomerAuthProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/billing" element={<BillingPage />} />
              <Route path="/payments" element={<PaymentsPage />} />
              <Route path="/customer-portal" element={<CustomerPortalPage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route
                path="/request-connection"
                element={<RequestConnectionPage />}
              />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Route>

            {/* Auth Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            {/* Customer Routes */}
            <Route path="/customer-login" element={<CustomerLoginPage />} />
            <Route
              path="/customer-dashboard"
              element={<CustomerDashboardPage />}
            />
            <Route path="/customer-bills" element={<CustomerBillsPage />} />
            <Route
              path="/customer-payments"
              element={<CustomerPaymentsPage />}
            />
            <Route
              path="/customer-complaints"
              element={<CustomerComplaintsPage />}
            />
            <Route path="/customer-usage" element={<CustomerUsagePage />} />
            <Route path="/submit-complaint" element={<SubmitComplaintPage />} />

            {/* Admin Routes */}
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<DashboardPage />} />
              <Route
                path="/admin/control-center"
                element={<ControlCenterPage />}
              />
              <Route
                path="/admin/advanced-analytics"
                element={<AdvancedAnalyticsPage />}
              />
              <Route
                path="/admin/water-operations"
                element={<WaterOperationsPage />}
              />
              <Route
                path="/admin/asset-management"
                element={<AssetManagementPage />}
              />
              <Route path="/admin/workflow" element={<WorkflowCenterPage />} />
              <Route path="/admin/analytics" element={<AnalyticsPage />} />
              <Route
                path="/admin/maintenance"
                element={<MaintenanceSchedulerPage />}
              />
              <Route path="/admin/reports" element={<AdminReportsPage />} />
              <Route
                path="/admin/integrations"
                element={<IntegrationsPage />}
              />
              <Route
                path="/admin/customers"
                element={<CustomerManagementPage />}
              />
              <Route
                path="/admin/notifications"
                element={<NotificationsPage />}
              />
              <Route path="/admin/settings" element={<SettingsPage />} />
            </Route>
          </Routes>
        </Router>
      </CustomerAuthProvider>
    </ToastProvider>
  );
}

export default App;
