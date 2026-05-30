import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Eye, EyeOff, ShoppingBag } from 'lucide-react'
import { loginStart, loginSuccess, loginFailure, clearError } from '../store/slices/authSlice'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { loading, error, isAuthenticated } = useSelector(s => s.auth)
  const from = location.state?.from?.pathname || '/'

  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)

  useEffect(() => { if (isAuthenticated) navigate(from, { replace: true }) }, [isAuthenticated])
  useEffect(() => { dispatch(clearError()) }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(loginStart())
    // Simulate auth (FakeStore doesn't have real user auth)
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('shoplux_users') || '[]')
      const found = users.find(u => u.email === form.email && u.password === form.password)
      if (found) {
        dispatch(loginSuccess({ name: found.name, email: found.email }))
        toast.success(`Welcome back, ${found.name.split(' ')[0]}!`)
      } else {
        dispatch(loginFailure('Invalid email or password'))
      }
    }, 800)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-stone-50 to-brand-50 dark:from-stone-950 dark:to-stone-900">
      <div className="w-full max-w-md animate-slide-up">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 font-display text-3xl font-bold text-stone-900 dark:text-stone-50">
            <ShoppingBag className="text-brand-500" size={28} />
            Shop<span className="text-brand-500">Lux</span>
          </Link>
          <p className="mt-2 text-stone-500 dark:text-stone-400 text-sm">Sign in to your account</p>
        </div>

        <div className="bg-white dark:bg-stone-900 rounded-2xl shadow-xl border border-stone-100 dark:border-stone-800 p-8">
          {error && (
            <div className="mb-4 p-3 bg-rose-50 dark:bg-rose-950 border border-rose-200 dark:border-rose-800 rounded-lg text-sm text-rose-600 dark:text-rose-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">Email</label>
              <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-sm text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">Password</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} required value={form.password} onChange={e => setForm({...form, password: e.target.value})}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-sm text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition pr-11" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-300">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-3 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors text-sm">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-stone-500 dark:text-stone-400">
            Don't have an account?{' '}
            <Link to="/signup" className="text-brand-500 font-semibold hover:text-brand-600 transition-colors">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
