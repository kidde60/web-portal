import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Droplet, Plus, ArrowRight } from "lucide-react";
import Button from "./Button";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Billing", href: "/billing" },
    { label: "News", href: "/news" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-lg flex items-center justify-center">
              <Droplet className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">BOR Water</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-gray-600 hover:text-primary-600 transition-smooth font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="md:flex items-center gap-3">
            {/* Notification Center */}
            {/* <NotificationCenter
              notifications={state.notifications as any}
              onMarkAsRead={() => {}}
              onClear={() => {}}
              onClearAll={() => {}}
            /> */}

            {/* Request Connection Button */}
            <Link to="/request-connection">
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4" />
                Request Connection
              </Button>
            </Link>

            {/* Auth Buttons */}
            <Link to="/customer-login">
              <Button variant="outline" size="sm">
                Customer Login
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="sm">
                Admin Login
              </Button>
            </Link>
            {/* <Link to="/register">
              <Button variant="primary" size="sm">
                Register
              </Button>
            </Link> */}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="block px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-smooth"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-2 px-4 pt-2">
              <Link to="/login" className="flex-1">
                <Button variant="outline" size="sm" fullWidth>
                  Login
                </Button>
              </Link>
              <Link to="/register" className="flex-1">
                <Button variant="primary" size="sm" fullWidth>
                  Register
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
