import React from 'react'
import Card from '../../components/Card'
import Button from '../../components/Button'

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold mb-12">Contact Us</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <Card>
            <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
            <form className="space-y-4">
              <input type="text" placeholder="Name" className="w-full px-4 py-2 border rounded" />
              <input type="email" placeholder="Email" className="w-full px-4 py-2 border rounded" />
              <textarea placeholder="Message" rows={5} className="w-full px-4 py-2 border rounded"></textarea>
              <Button variant="primary" fullWidth>Send Message</Button>
            </form>
          </Card>
          <Card>
            <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Phone</h3>
                <p className="text-gray-600">1-800-WATER-911</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-gray-600">support@borwater.com</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Address</h3>
                <p className="text-gray-600">123 Water Street<br/>City, State 12345</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Hours</h3>
                <p className="text-gray-600">Monday - Friday: 8 AM - 6 PM<br/>Saturday: 9 AM - 4 PM<br/>Sunday: Closed</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
