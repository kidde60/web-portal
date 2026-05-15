import React from 'react'
import { Link } from 'react-router-dom'
import Card from '../../components/Card'
import Button from '../../components/Button'

const RegisterPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 to-secondary-600">
      <Card className="w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6">Register</h1>
        <form className="space-y-4">
          <input type="text" placeholder="Full Name" className="w-full px-4 py-2 border rounded" />
          <input type="email" placeholder="Email" className="w-full px-4 py-2 border rounded" />
          <input type="password" placeholder="Password" className="w-full px-4 py-2 border rounded" />
          <input type="password" placeholder="Confirm Password" className="w-full px-4 py-2 border rounded" />
          <Button variant="primary" fullWidth>Register</Button>
        </form>
        <p className="mt-6 text-center text-gray-600">Already have an account? <Link to="/login" className="text-primary-600 font-semibold">Login</Link></p>
      </Card>
    </div>
  )
}

export default RegisterPage
