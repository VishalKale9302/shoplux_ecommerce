import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { ShoppingBag, Heart, User, LogOut, Sun, Moon, Menu, X } from 'lucide-react'
import { logout } from '../../store/slices/authSlice'
import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'

export default function Navbar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isAuthenticated, user } = useSelector(s => s.auth)
  const cartCount = useSelector(s => s.cart.items.reduce((acc, i) => acc + i.quantity, 0))
  const wishlistCount = useSelector(s => s.wishlist.items.length)
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    dispatch(logout())
    toast.success('Logged out successfully')
    navigate('/')
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 dark:bg-stone-950/95 backdrop-blur-md shadow-sm' : 'bg-white dark:bg-stone-950'} border-b border-stone-100 dark:border-stone-800`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="font-display text-2xl font-bold text-stone-900 dark:text-stone-50 tracking-tight">
            Shop<span className="text-brand-500">Lux</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-brand-500 dark:hover:text-brand-400 transition-colors">Home</Link>
            <Link to="/products" className="text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-brand-500 dark:hover:text-brand-400 transition-colors">Products</Link>
            {isAuthenticated && (
              <>
                <Link to="/wishlist" className="text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-brand-500 dark:hover:text-brand-400 transition-colors">Wishlist</Link>
                <Link to="/cart" className="text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-brand-500 dark:hover:text-brand-400 transition-colors">Cart</Link>
              </>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button onClick={() => setDark(!dark)} className="p-2 rounded-lg text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {isAuthenticated ? (
              <>
                <Link to="/wishlist" className="relative p-2 rounded-lg text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors">
                  <Heart size={18} />
                  {wishlistCount > 0 && <span className="absolute top-0.5 right-0.5 bg-rose-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{wishlistCount}</span>}
                </Link>
                <Link to="/cart" className="relative p-2 rounded-lg text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors">
                  <ShoppingBag size={18} />
                  {cartCount > 0 && <span className="absolute top-0.5 right-0.5 bg-brand-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{cartCount}</span>}
                </Link>
                <div className="hidden md:flex items-center gap-1 pl-2 border-l border-stone-200 dark:border-stone-700 ml-1">
                  <span className="text-xs text-stone-500 dark:text-stone-400">Hi, {user?.name?.split(' ')[0] || 'User'}</span>
                  <button onClick={handleLogout} className="p-2 rounded-lg text-stone-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950 transition-colors">
                    <LogOut size={16} />
                  </button>
                </div>
              </>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login" className="px-4 py-1.5 text-sm font-medium text-stone-700 dark:text-stone-300 hover:text-brand-500 transition-colors">Login</Link>
                <Link to="/signup" className="px-4 py-1.5 text-sm font-semibold bg-brand-500 hover:bg-brand-600 text-white rounded-lg transition-colors">Sign Up</Link>
              </div>
            )}

            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors">
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-100 dark:border-stone-800 bg-white dark:bg-stone-950 animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            <Link to="/" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-stone-700 dark:text-stone-300 hover:text-brand-500">Home</Link>
            <Link to="/products" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-stone-700 dark:text-stone-300 hover:text-brand-500">Products</Link>
            {isAuthenticated ? (
              <>
                <Link to="/wishlist" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-stone-700 dark:text-stone-300 hover:text-brand-500">Wishlist {wishlistCount > 0 && `(${wishlistCount})`}</Link>
                <Link to="/cart" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-stone-700 dark:text-stone-300 hover:text-brand-500">Cart {cartCount > 0 && `(${cartCount})`}</Link>
                <button onClick={() => { handleLogout(); setMobileOpen(false) }} className="block text-sm font-medium text-rose-500">Logout</button>
              </>
            ) : (
              <div className="flex gap-3 pt-2">
                <Link to="/login" onClick={() => setMobileOpen(false)} className="flex-1 text-center py-2 text-sm font-medium border border-stone-200 dark:border-stone-700 rounded-lg text-stone-700 dark:text-stone-300">Login</Link>
                <Link to="/signup" onClick={() => setMobileOpen(false)} className="flex-1 text-center py-2 text-sm font-semibold bg-brand-500 text-white rounded-lg">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
