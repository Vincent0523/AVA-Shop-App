import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { User } from 'lucide-react'
import PasswordInput from '../../components/ui/PasswordInput'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate  = useNavigate()
  const [searchParams] = useSearchParams()
  const [form,    setForm]    = useState({ username: '', password: '' })
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const username = searchParams.get('user') || ''
    if (!username) return
    setForm(f => ({ ...f, username }))
  }, [searchParams])

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async e => {
    e.preventDefault()
    if (!form.username.trim() || !form.password.trim()) {
      setError('Please enter your username and password.')
      return
    }

    setLoading(true)
    setError('')

    const res = await login(form.username.trim(), form.password)
    setLoading(false)

    if (!res.ok) {
      setError(res.error || 'Invalid username or password.')
      return
    }

    navigate(res.user?.role === 'admin' ? '/admin/dashboard' : '/sale', { replace: true })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-300 p-6">
      <div className="w-full max-w-sm">
        {/* Logo box */}
        <div className="text-center mb-8">
          <div className="inline-block border-2 border-gray-800 px-4 py-2 mb-6">
            <span className="text-sm font-bold text-gray-800 tracking-widest">AVA</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Shop Assistance</h1>
          <p className="text-sm text-gray-600">Fill in details to login</p>
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm font-medium">
            {error}
          </div>
        )}
        {searchParams.get('user') && !form.password && (
          <div className="mb-4 px-4 py-3 bg-blue-50 border border-blue-200 text-blue-700 rounded text-sm">
            Username is prefilled from the invite link. Enter your password to continue.
          </div>
        )}

        <form onSubmit={submit} className="space-y-4">
          {/* Username */}
          <div>
            <div className="relative">
              <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" />
              <input
                name="username"
                autoFocus
                autoComplete="username"
                placeholder="Username"
                value={form.username}
                onChange={handle}
                className="w-full pl-9 pr-4 py-2.5 border border-gray-400 rounded bg-white text-gray-900 placeholder-gray-600 focus:outline-none focus:border-gray-600 transition"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <PasswordInput
              name="password"
              autoComplete="current-password"
              placeholder="Password"
              value={form.password}
              onChange={handle}
              className="w-full pr-4 py-2.5 border border-gray-400 rounded bg-white text-gray-900 placeholder-gray-600 focus:outline-none focus:border-gray-600 transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2.5 rounded transition disabled:opacity-50 disabled:cursor-not-allowed mt-6"
          >
            {loading ? 'Signing in…' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  )
}
