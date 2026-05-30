import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Heart, ShoppingBag } from 'lucide-react'
import { addToCart } from '../../store/slices/cartSlice'
import { toggleWishlist } from '../../store/slices/wishlistSlice'
import StarRating from '../common/StarRating'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const wishlistItems = useSelector(s => s.wishlist.items)
  const { isAuthenticated } = useSelector(s => s.auth)
  const isWishlisted = wishlistItems.some(i => i.id === product.id)

  const handleAddToCart = (e) => {
    e.preventDefault()
    if (!isAuthenticated) { toast.error('Please login to add to cart'); return }
    dispatch(addToCart(product))
    toast.success('Added to cart!')
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    if (!isAuthenticated) { toast.error('Please login to save items'); return }
    dispatch(toggleWishlist(product))
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!')
  }

  const categoryLabel = product.category.replace("men's clothing", "Men's").replace("women's clothing", "Women's").replace('jewelery', 'Jewelry')

  return (
    <Link to={`/products/${product.id}`} className="group block bg-white dark:bg-stone-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-stone-100 dark:border-stone-800 animate-fade-in">
      {/* Image */}
      <div className="relative bg-stone-50 dark:bg-stone-800 h-56 flex items-center justify-center p-6 overflow-hidden">
        <img src={product.image} alt={product.title} className="max-h-40 max-w-full object-contain group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        <button onClick={handleWishlist} className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all ${isWishlisted ? 'bg-rose-500 text-white' : 'bg-white/80 dark:bg-stone-700/80 text-stone-500 dark:text-stone-300 hover:bg-rose-50 hover:text-rose-500'}`}>
          <Heart size={15} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
        <span className="absolute top-3 left-3 bg-white/80 dark:bg-stone-700/80 backdrop-blur-sm text-[10px] font-semibold text-stone-500 dark:text-stone-300 px-2 py-1 rounded-full uppercase tracking-wide">
          {categoryLabel}
        </span>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="text-sm font-medium text-stone-800 dark:text-stone-200 line-clamp-2 leading-snug mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
          {product.title}
        </h3>
        <StarRating rating={product.rating?.rate} count={product.rating?.count} />
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-stone-900 dark:text-stone-50">${product.price.toFixed(2)}</span>
          <button onClick={handleAddToCart} className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white text-xs font-semibold rounded-lg transition-colors">
            <ShoppingBag size={13} /> Add
          </button>
        </div>
      </div>
    </Link>
  )
}
