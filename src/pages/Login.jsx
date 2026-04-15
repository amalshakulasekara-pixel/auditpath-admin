import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ADMIN_PASSWORD } from '../utils/store'

export default function Login() {
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  async function handle(e) {
    e.preventDefault()
    setLoading(true)
    setErr('')
    await new Promise(r => setTimeout(r, 600))
    if (pw === ADMIN_PASSWORD) {
      localStorage.setItem('ap_admin_auth', 'true')
      nav('/')
    } else {
      setErr('Incorrect password. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center p-4">
      <div className="w-full max-w-sm animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-teal/20 border border-teal/30 mb-4">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M4 22 L14 6 L24 22" stroke="#1D9E75" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              <path d="M9 17 L19 17" stroke="#1D9E75" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <h1 className="text-white text-2xl font-semibold tracking-tight">Audit Path</h1>
          <p className="text-teal-light/60 text-sm mt-1">Admin Portal</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <form onSubmit={handle} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-teal-light/70 uppercase tracking-wider mb-2">
                Admin Password
              </label>
              <input
                type="password"
                value={pw}
                onChange={e => { setPw(e.target.value); setErr('') }}
                placeholder="Enter password"
                className="w-full px-4 py-3 bg-white/10 border border-white/15 rounded-xl text-white placeholder-white/30 text-sm focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal/40 transition-all"
                autoFocus
              />
            </div>

            {err && (
              <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M7 4.5v3M7 9.5h0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                {err}
              </div>
            )}

            <button
              type="submit"
              disabled={!pw || loading}
              className="w-full bg-teal hover:bg-teal-deep text-white font-medium py-3 rounded-xl text-sm transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="32" strokeDashoffset="12"/>
                  </svg>
                  Signing in...
                </>
              ) : 'Sign in'}
            </button>
          </form>
        </div>

        <p className="text-center text-white/20 text-xs mt-6">
          Audit Path · Admin · Secure Access
        </p>
      </div>
    </div>
  )
}
