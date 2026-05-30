import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ShoppingBag, Heart, ArrowLeft, Share2 } from 'lucide-react'
import { fetchProductById, clearSelectedProduct } from '../store/slices/productSlice'
import { addToCart } from '../store/slices/cartSlice'
import { toggleWishlist } from '../store/slices/wishlistSlice'
import StarRating from '../components/common/StarRating'
import Spinner from '../components/common/Spinner'
import toast from 'react-hot-toast'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { selectedProduct: product, loading } = useSelector(s => s.products)
  const wishlistItems = useSelector(s => s.wishlist.items)
  const { isAuthenticated } = useSelector(s => s.auth)
  const isWishlisted = product && wishlistItems.some(i => i.id === product.id)

  useEffect(() => {
    dispatch(fetchProductById(id))
    return () => dispatch(clearSelectedProduct())
  }, [id])

  if (loading) return <div className="pt-16"><Spinner size="lg" /></div>
  if (!product) return null

  const handleAddToCart = () => {
    if (!isAuthenticated) { toast.error('Please login to add to cart'); return }
    dispatch(addToCart(product))
    toast.success('Added to cart!')
  }

  const handleWishlist = () => {
    if (!isAuthenticated) { toast.error('Please login to save items'); return }
    dispatch(toggleWishlist(product))
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist!')
  }

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back button */}
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400 hover:text-brand-500 mb-8 transition-colors group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to products
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-fade-in">
          {/* Image */}
          <div className="bg-white dark:bg-stone-900 rounded-3xl p-10 flex items-center justify-center border border-stone-100 dark:border-stone-800 shadow-sm h-96 lg:h-auto">
            <img src={product.image} alt={product.title} className="max-w-xs max-h-80 object-contain" />
          </div>

          {/* Details */}
          <div className="space-y-5">
            <div>
              <span className="text-xs font-semibold text-brand-500 uppercase tracking-widest bg-brand-50 dark:bg-brand-950 px-3 py-1 rounded-full">
                {product.category}
              </span>
              <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50 mt-4 leading-tight">{product.title}</h1>
            </div>

            <div className="flex items-center gap-4">
              <StarRating rating={product.rating?.rate} count={product.rating?.count} />
              <span className="text-xs text-stone-400">·</span>
              <span className="text-xs text-stone-500 dark:text-stone-400">{product.rating?.count} reviews</span>
            </div>

            <div className="text-4xl font-bold text-stone-900 dark:text-stone-50">${product.price.toFixed(2)}</div>

            <p className="text-stone-600 dark:text-stone-400 leading-relaxed text-sm">{product.description}</p>

            <div className="flex gap-3 pt-4">
              <button onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 py-4 bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white font-semibold rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-brand-500/20">
                <ShoppingBag size={18} /> Add to Cart
              </button>
              <button onClick={handleWishlist}
                className={`w-14 flex items-center justify-center rounded-xl border-2 transition-all ${isWishlisted ? 'bg-rose-500 border-rose-500 text-white' : 'border-stone-200 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-rose-300 hover:text-rose-500'}`}>
                <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
              <button onClick={() => { navigator.clipboard?.writeText(window.location.href); toast.success('Link copied!') }}
                className="w-14 flex items-center justify-center rounded-xl border-2 border-stone-200 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-brand-300 hover:text-brand-500 transition-all">
                <Share2 size={18} />
              </button>
            </div>

            {/* Details table */}
            <div className="border-t border-stone-100 dark:border-stone-800 pt-5 space-y-2">
              <div className="flex items-center justify-between text-sm py-2 border-b border-stone-50 dark:border-stone-800">
                <span className="text-stone-500 dark:text-stone-400">Category</span>
                <span className="font-medium text-stone-700 dark:text-stone-300 capitalize">{product.category}</span>
              </div>
              <div className="flex items-center justify-between text-sm py-2 border-b border-stone-50 dark:border-stone-800">
                <span className="text-stone-500 dark:text-stone-400">Rating</span>
                <span className="font-medium text-stone-700 dark:text-stone-300">{product.rating?.rate} / 5</span>
              </div>
              <div className="flex items-center justify-between text-sm py-2">
                <span className="text-stone-500 dark:text-stone-400">In Stock</span>
                <span className="font-medium text-emerald-500">Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
