'use client'

import { useState } from 'react'
import { useSignInEmailPassword } from '@nhost/react'
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline'

interface SignInFormProps {
  onSwitchToSignUp: () => void
}

export default function SignInForm({ onSwitchToSignUp }: SignInFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const { signInEmailPassword, isLoading, error: signInError, isSuccess } = useSignInEmailPassword()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    try {
      const { error } = await signInEmailPassword(email, password)
      if (error) {
        // Provide more helpful error messages
        if (error.message.includes('401') || error.message.includes('Unauthorized')) {
          setError('Invalid email or password. Please check your credentials and try again.')
        } else if (error.message.includes('email not confirmed')) {
          setError('Please check your email and click the verification link before signing in.')
        } else {
          setError(error.message)
        }
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.')
    }
  }

  return (
    <div className="w-full max-w-md space-y-8">
      <div>
        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
          Sign in to your account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Welcome back to Super Post Chatbot
        </p>
        <p className="mt-1 text-center text-xs text-gray-500">
          Make sure to verify your email before signing in
        </p>
      </div>
      
      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm px-3 py-2"
              placeholder="Enter your email"
            />
          </div>
          
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="relative mt-1">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm pr-10 px-3 py-2"
                placeholder="Enter your password"
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeSlashIcon className="h-5 w-5 text-gray-400" />
                ) : (
                  <EyeIcon className="h-5 w-5 text-gray-400" />
                )}
              </button>
            </div>
          </div>
        </div>

        {(error || signInError) && (
          <div className="rounded-md bg-red-50 p-4">
            <div className="text-sm text-red-700">
              {error || signInError?.message}
            </div>
          </div>
        )}

        {isSuccess && (
          <div className="rounded-md bg-green-50 p-4">
            <div className="text-sm text-green-700">
              Signing in...
            </div>
          </div>
        )}

        <div>
          <button
            type="submit"
            disabled={isLoading || isSuccess}
            className="group relative flex w-full justify-center rounded-md bg-primary-600 px-3 py-2 text-sm font-semibold text-white hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading || isSuccess ? 'Signing in...' : 'Sign in'}
          </button>
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={onSwitchToSignUp}
            className="text-sm text-primary-600 hover:text-primary-500"
          >
            Don't have an account? Sign up
          </button>
        </div>
      </form>
    </div>
  )
}
