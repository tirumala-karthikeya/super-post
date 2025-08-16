'use client'

import { useState, useEffect } from 'react'
import SignInForm from './SignInForm'
import SignUpForm from './SignUpForm'

export default function AuthPage() {
  const [isSignIn, setIsSignIn] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <SignInForm onSwitchToSignUp={() => {}} />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {isSignIn ? (
          <SignInForm onSwitchToSignUp={() => setIsSignIn(false)} />
        ) : (
          <SignUpForm onSwitchToSignIn={() => setIsSignIn(true)} />
        )}
      </div>
    </div>
  )
}
