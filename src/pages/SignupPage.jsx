import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Eye, EyeOff, ShoppingBag } from 'lucide-react'
import { signup } from '../store/slices/authSlice'
import toast from 'react-hot-toast'

export default function SignupPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isAuthenticated } = useSelector(s => s.auth)
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [showPass, setShowPass] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => { if (isAuthenticated) navigate('/') }, [isAuthenticated])

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.includes('@')) e.email = 'Valid email required'
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters'
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    const users = JSON.parse(localStorage.getItem('shoplux_users') || '[]')
    if (users.find(u => u.email === form.email)) {
      setErrors({ email: 'Email already registered' }); return
    }
    users.push({ name: form.name, email: form.email, password: form.password })
    localStorage.setItem('shoplux_users', JSON.stringify(users))
    dispatch(signup({ name: form.name, email: form.email }))
    toast.success('Account created! Welcome aboard!')
  }

  const field = (key, label, type = 'text', placeholder = '') => (
    <div>
      <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">{label}</label>
      <input type={type} value={form[key]} onChange={e => { setForm({...form, [key]: e.target.value}); setErrors({...errors, [key]: ''}) }}
        placeholder={placeholder}
        className={`w-full px-4 py-3 bg-stone-50 dark:bg-stone-800 border rounded-xl text-sm text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition ${errors[key] ? 'border-rose-400' : 'border-stone-200 dark:border-stone-700'}`} />
      {errors[key] && <p className="text-xs text-rose-500 mt-1">{errors[key]}</p>}
    </div>
  )

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-stone-50 to-brand-50 dark:from-stone-950 dark:to-stone-900">
      <div className="w-full max-w-md animate-slide-up">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 font-display text-3xl font-bold text-stone-900 dark:text-stone-50">
            <ShoppingBag className="text-brand-500" size={28} />
            Shop<span className="text-brand-500">Lux</span>
          </Link>
          <p className="mt-2 text-stone-500 dark:text-stone-400 text-sm">Create your account</p>
        </div>

        <div className="bg-white dark:bg-stone-900 rounded-2xl shadow-xl border border-stone-100 dark:border-stone-800 p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {field('name', 'Full Name', 'text', 'John Doe')}
            {field('email', 'Email', 'email', 'you@example.com')}
            <div>
              <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">Password</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={form.password} onChange={e => { setForm({...form, password: e.target.value}); setErrors({...errors, password: ''}) }}
                  placeholder="Min 6 characters"
                  className={`w-full px-4 py-3 bg-stone-50 dark:bg-stone-800 border rounded-xl text-sm text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition pr-11 ${errors.password ? 'border-rose-400' : 'border-stone-200 dark:border-stone-700'}`} />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-rose-500 mt-1">{errors.password}</p>}
            </div>
            {field('confirm', 'Confirm Password', 'password', 'Repeat password')}
            <button type="submit" className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors text-sm">
              Create Account
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-stone-500 dark:text-stone-400">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-500 font-semibold hover:text-brand-600">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
