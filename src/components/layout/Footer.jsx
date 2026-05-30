import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-stone-900 dark:bg-stone-950 text-stone-400 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-display text-2xl text-white mb-3">Shop<span className="text-brand-400">Lux</span></h3>
            <p className="text-sm leading-relaxed max-w-xs">Premium products curated for the modern lifestyle. Quality meets convenience.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-stone-200 mb-3 uppercase tracking-wider">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products" className="hover:text-brand-400 transition-colors">All Products</Link></li>
              <li><Link to="/cart" className="hover:text-brand-400 transition-colors">Cart</Link></li>
              <li><Link to="/wishlist" className="hover:text-brand-400 transition-colors">Wishlist</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-stone-200 mb-3 uppercase tracking-wider">Account</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/login" className="hover:text-brand-400 transition-colors">Login</Link></li>
              <li><Link to="/signup" className="hover:text-brand-400 transition-colors">Sign Up</Link></li>
              <li><Link to="/checkout" className="hover:text-brand-400 transition-colors">Checkout</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-stone-800 mt-10 pt-6 text-center text-xs text-stone-600">
          © {new Date().getFullYear()} ShopLux. Built with React + Vite + Redux Toolkit.
        </div>
      </div>
    </footer>
  )
}
