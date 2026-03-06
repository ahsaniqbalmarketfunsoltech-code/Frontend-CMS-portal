'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertCircle, Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    if (!username || !password) {
      setError('Please enter both username and password')
      return
    }

    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      if (username === 'admin' && password === 'password') {
        setSuccess(true)
        setTimeout(() => {
          window.location.href = '/dashboard'
        }, 1000)
      } else {
        setError('Invalid username or password')
        setIsLoading(false)
      }
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/10 flex items-center justify-center px-4">
      {/* Success toast */}
      {success && (
        <div className="fixed top-4 right-4 flex items-center gap-2 rounded-lg bg-green-100 text-green-800 px-4 py-3 shadow-lg">
          <div className="h-2 w-2 rounded-full bg-green-600"></div>
          <span className="text-sm font-medium">Login successful! Redirecting...</span>
        </div>
      )}

      <div className="w-full max-w-md">
        <Card className="border-0 shadow-xl">
          <CardHeader className="space-y-6 pb-8">
            {/* Logo */}
            <div className="flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary">
                <span className="text-2xl font-bold text-primary-foreground">CMS</span>
              </div>
            </div>
            
            <div className="space-y-2 text-center">
              <CardTitle className="text-2xl">Welcome Back</CardTitle>
              <CardDescription>
                Enterprise CMS Portal
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Error message */}
              {error && (
                <div className="flex items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
                  <AlertCircle size={20} className="text-destructive flex-shrink-0" />
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}

              {/* Username */}
              <div className="space-y-2">
                <label htmlFor="username" className="text-sm font-medium">
                  Username
                </label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={isLoading}
                  autoComplete="username"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium">
                  Password
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Google email info */}
              <div className="rounded-lg bg-accent/10 p-3 text-sm">
                <p className="text-muted-foreground">
                  <span className="font-medium">Current Google Account:</span>
                  <br />
                  your-email@gmail.com
                </p>
              </div>

              {/* Remember me */}
              <div className="flex items-center gap-2">
                <input
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={isLoading}
                  className="h-4 w-4 rounded border-border"
                />
                <label htmlFor="remember" className="text-sm cursor-pointer">
                  Remember me
                </label>
              </div>

              {/* Login button */}
              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin"></div>
                    Logging in...
                  </div>
                ) : (
                  'Login'
                )}
              </Button>

              {/* Demo credentials hint */}
              <div className="rounded-lg border border-border bg-background/50 p-3 text-xs text-muted-foreground">
                <p className="font-medium mb-2">Demo Credentials:</p>
                <p>Username: <span className="font-mono text-foreground">admin</span></p>
                <p>Password: <span className="font-mono text-foreground">password</span></p>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Footer text */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          © 2024 Enterprise CMS Portal. All rights reserved.
        </p>
      </div>
    </div>
  )
}
