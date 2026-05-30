import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ArrowRight, ShieldCheck, Truck, RefreshCw, HeadphonesIcon } from 'lucide-react'
import { fetchProducts, fetchCategories } from '../store/slices/productSlice'
import ProductCard from '../components/product/ProductCard'
import Spinner from '../components/common/Spinner'

const CATEGORIES = [
  { key: "electronics", label: "Electronics", icon: "⚡", color: "from-blue-500 to-cyan-400" },
  { key: "jewelery", label: "Jewelry", icon: "💎", color: "from-violet-500 to-pink-400" },
  { key: "men's clothing", label: "Men's", icon: "👔", color: "from-slate-600 to-slate-400" },
  { key: "women's clothing", label: "Women's", icon: "👗", color: "from-rose-500 to-pink-400" },
]

const FEATURES = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over $50" },
  { icon: RefreshCw, title: "Easy Returns", desc: "30-day return policy" },
  { icon: ShieldCheck, title: "Secure Payment", desc: "100% protected" },
  { icon: HeadphonesIcon, title: "24/7 Support", desc: "Always here to help" },
]

export default function HomePage() {
  const dispatch = useDispatch()
  const { items, loading } = useSelector(s => s.products)

  useEffect(() => {
    dispatch(fetchProducts())
    dispatch(fetchCategories())
  }, [])

  const featured = items.filter(p => p.rating?.rate >= 4.5).slice(0, 4)
  const topPicks = items.slice(0, 8)

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-stone-900 via-stone-800 to-brand-900 text-white py-24 px-4">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-brand-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-brand-600 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center animate-slide-up">
          <span className="inline-block bg-brand-500/20 border border-brand-500/30 text-brand-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 uppercase tracking-widest">
            New Season Arrivals
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
            Discover Your <br />
            <span className="text-brand-400">Perfect Style</span>
          </h1>
          <p className="text-stone-300 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Explore thousands of premium products across electronics, fashion, and jewelry — all at unbeatable prices.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-500 hover:bg-brand-400 text-white font-semibold rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-brand-900/30">
              Shop Now <ArrowRight size={18} />
            </Link>
            <Link to="/products" className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 transition-all">
              Browse Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white dark:bg-stone-900 border-b border-stone-100 dark:border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-50 dark:bg-brand-950 rounded-lg flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-brand-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-stone-800 dark:text-stone-200">{title}</p>
                  <p className="text-xs text-stone-500 dark:text-stone-400">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50">Shop by Category</h2>
            <p className="text-stone-500 dark:text-stone-400 text-sm mt-1">Find what you're looking for</p>
          </div>
          <Link to="/products" className="text-sm font-semibold text-brand-500 hover:text-brand-600 flex items-center gap-1">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map(cat => (
            <Link key={cat.key} to={`/products?category=${cat.key}`}
              className={`relative bg-gradient-to-br ${cat.color} rounded-2xl p-6 text-white overflow-hidden group hover:-translate-y-1 transition-transform shadow-lg`}>
              <div className="text-4xl mb-3">{cat.icon}</div>
              <p className="font-semibold text-lg">{cat.label}</p>
              <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight size={16} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50">Top Rated</h2>
            <p className="text-stone-500 dark:text-stone-400 text-sm mt-1">Highly rated by our customers</p>
          </div>
          <Link to="/products" className="text-sm font-semibold text-brand-500 hover:text-brand-600 flex items-center gap-1">
            See all <ArrowRight size={14} />
          </Link>
        </div>
        {loading ? <Spinner /> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      {/* New Arrivals */}
      <section className="bg-stone-100 dark:bg-stone-900/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50">New Arrivals</h2>
              <p className="text-stone-500 dark:text-stone-400 text-sm mt-1">Fresh picks just for you</p>
            </div>
            <Link to="/products" className="text-sm font-semibold text-brand-500 hover:text-brand-600 flex items-center gap-1">
              See all <ArrowRight size={14} />
            </Link>
          </div>
          {loading ? <Spinner /> : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {topPicks.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-brand-500 py-16 px-4 text-center text-white">
        <h2 className="font-display text-4xl font-bold mb-4">Ready to Shop?</h2>
        <p className="text-brand-100 mb-8 text-lg">Join thousands of happy customers today.</p>
        <Link to="/signup" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand-600 font-bold rounded-xl hover:bg-brand-50 transition-colors shadow-lg">
          Get Started <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  )
}
