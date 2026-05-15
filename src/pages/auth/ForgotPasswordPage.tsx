import React from 'react'
import { Link } from 'react-router-dom'
import Card from '../../components/Card'
import Button from '../../components/Button'

const ForgotPasswordPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 to-secondary-600">
      <Card className="w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6">Reset Password</h1>
        <p className="text-gray-600 mb-6">Enter your email to receive password reset instructions</p>
        <form className="space-y-4">
          <input type="email" placeholder="Email" className="w-full px-4 py-2 border rounded" />
          <Button variant="primary" fullWidth>Send Reset Link</Button>
        </form>
        <p className="mt-6 text-center text-gray-600"><Link to="/login" className="text-primary-600 font-semibold">Back to Login</Link></p>
      </Card>
    </div>
  )
}

export default ForgotPasswordPage
