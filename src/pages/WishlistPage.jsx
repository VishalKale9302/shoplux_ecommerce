import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { Heart, ArrowRight, ShoppingBag, Trash2 } from 'lucide-react'
import { removeFromWishlist } from '../store/slices/wishlistSlice'
import { addToCart } from '../store/slices/cartSlice'
import StarRating from '../components/common/StarRating'
import toast from 'react-hot-toast'

export default function WishlistPage() {
  const { items } = useSelector(s => s.wishlist)
  const dispatch = useDispatch()

  const handleAddToCart = (item) => {
    dispatch(addToCart(item))
    toast.success('Added to cart!')
  }

  if (items.length === 0) return (
    <div className="pt-16 min-h-screen flex items-center justify-center px-4">
      <div className="text-center animate-slide-up">
        <Heart size={64} className="mx-auto text-stone-200 dark:text-stone-700 mb-4" />
        <h2 className="font-display text-2xl font-bold text-stone-700 dark:text-stone-300 mb-2">Your wishlist is empty</h2>
        <p className="text-stone-400 dark:text-stone-500 mb-8 text-sm">Save items you love for later.</p>
        <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors">
          Explore Products <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50 mb-8">
          My Wishlist <span className="text-brand-500">({items.length})</span>
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {items.map(item => (
            <div key={item.id} className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm overflow-hidden group hover:shadow-md transition-all hover:-translate-y-0.5 animate-fade-in">
              <Link to={`/products/${item.id}`} className="block bg-stone-50 dark:bg-stone-800 h-48 flex items-center justify-center p-6">
                <img src={item.image} alt={item.title} className="max-h-36 max-w-full object-contain group-hover:scale-105 transition-transform duration-300" loading="lazy" />
              </Link>
              <div className="p-4">
                <Link to={`/products/${item.id}`} className="block text-sm font-medium text-stone-800 dark:text-stone-200 line-clamp-2 hover:text-brand-500 transition-colors mb-2">
                  {item.title}
                </Link>
                <StarRating rating={item.rating?.rate} />
                <div className="flex items-center justify-between mt-3">
                  <span className="text-lg font-bold text-stone-900 dark:text-stone-50">${item.price.toFixed(2)}</span>
                  <div className="flex items-center gap-1">
                    <button onClick={() => handleAddToCart(item)} className="p-2 bg-brand-500 hover:bg-brand-600 text-white rounded-lg transition-colors">
                      <ShoppingBag size={14} />
                    </button>
                    <button onClick={() => { dispatch(removeFromWishlist(item.id)); toast.success('Removed from wishlist') }} className="p-2 text-stone-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950 rounded-lg transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
