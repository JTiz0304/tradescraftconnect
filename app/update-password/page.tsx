'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../lib/supabase'

export default function UpdatePasswordPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [recoveryReady, setRecoveryReady] = useState(false)
  const [verifying, setVerifying] = useState(true)

  useEffect(() => {
    let active = true

    const verifyRecovery = async () => {
      const params = new URLSearchParams(window.location.search)
      const tokenHash = params.get('token_hash')

      if (tokenHash) {
        const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type: 'recovery' })
        if (!active) return
        if (error) {
          setMessage('This password reset link is invalid or has expired. Please request a new one.')
          setVerifying(false)
          return
        }
        window.history.replaceState({}, '', '/update-password')
        setRecoveryReady(true)
        setVerifying(false)
        return
      }

      const { data: { session } } = await supabase.auth.getSession()
      if (!active) return
      setRecoveryReady(Boolean(session))
      if (!session) setMessage('Open the newest password reset email to continue.')
      setVerifying(false)
    }

    void verifyRecovery()
    return () => { active = false }
  }, [])

  const handleUpdate = async () => {
    if (password !== confirm) { setMessage('Passwords do not match.'); return }
    if (password.length < 8) { setMessage('Password must be at least 8 characters.'); return }

    setLoading(true)
    setMessage('')

    const { error } = await supabase.auth.updateUser({ password })

    setLoading(false)
    if (error) { setMessage(error.message); return }
    router.push('/dashboard')
  }

  const inputClass = "w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 mb-3"

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-2">Set new password</h1>
        <p className="text-gray-400 text-center mb-8">Choose a strong password for your account</p>

        {verifying ? (
          <p className="text-center text-gray-400">Verifying your reset link...</p>
        ) : recoveryReady ? (
          <form onSubmit={event => { event.preventDefault(); void handleUpdate() }}>
            <input
              type="password"
              placeholder="New Password"
              aria-label="New password"
              autoComplete="new-password"
              minLength={8}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              aria-label="Confirm new password"
              autoComplete="new-password"
              minLength={8}
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className={inputClass}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition mt-2"
            >
              {loading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        ) : (
          <a href="/reset-password" className="block rounded-xl bg-orange-500 px-4 py-3 text-center font-semibold text-white transition hover:bg-orange-600">Request a new reset link</a>
        )}

        {message && <p className="text-red-400 text-sm mt-3 text-center">{message}</p>}
      </div>
    </div>
  )
}
