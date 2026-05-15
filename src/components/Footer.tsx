import React from 'react'
import { Link } from 'react-router-dom'
import { Droplet, Phone, Mail, MapPin } from 'lucide-react'

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-lg flex items-center justify-center">
                <Droplet className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">BOR Water</span>
            </div>
            <p className="text-sm text-gray-400">
              Smart water utility management for sustainable communities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-primary-400 transition-smooth">Home</Link></li>
              <li><Link to="/about" className="hover:text-primary-400 transition-smooth">About</Link></li>
              <li><Link to="/services" className="hover:text-primary-400 transition-smooth">Services</Link></li>
              <li><Link to="/billing" className="hover:text-primary-400 transition-smooth">Billing</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/faq" className="hover:text-primary-400 transition-smooth">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-primary-400 transition-smooth">Contact</Link></li>
              <li><Link to="/news" className="hover:text-primary-400 transition-smooth">News</Link></li>
              <li><Link to="/reports" className="hover:text-primary-400 transition-smooth">Reports</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>1-800-WATER-911</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>support@borwater.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>123 Water Street, City, State</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              &copy; 2024 BOR Water Utility. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0 text-sm">
              <a href="#" className="hover:text-primary-400 transition-smooth">Privacy Policy</a>
              <a href="#" className="hover:text-primary-400 transition-smooth">Terms of Service</a>
              <a href="#" className="hover:text-primary-400 transition-smooth">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
