import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { ShoppingBag, ArrowRight, Trash2 } from 'lucide-react'
import CartItem from '../components/cart/CartItem'
import { clearCart } from '../store/slices/cartSlice'
import toast from 'react-hot-toast'

export default function CartPage() {
  const { items } = useSelector(s => s.cart)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const subtotal = items.reduce((acc, i) => acc + i.price * i.quantity, 0)
  const shipping = subtotal > 50 ? 0 : 9.99
  const total = subtotal + shipping

  if (items.length === 0) return (
    <div className="pt-16 min-h-screen flex items-center justify-center px-4">
      <div className="text-center animate-slide-up">
        <ShoppingBag size={64} className="mx-auto text-stone-200 dark:text-stone-700 mb-4" />
        <h2 className="font-display text-2xl font-bold text-stone-700 dark:text-stone-300 mb-2">Your cart is empty</h2>
        <p className="text-stone-400 dark:text-stone-500 mb-8 text-sm">Add something you love to get started.</p>
        <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors">
          Browse Products <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50">Shopping Cart <span className="text-brand-500">({items.length})</span></h1>
          <button onClick={() => { dispatch(clearCart()); toast.success('Cart cleared') }} className="flex items-center gap-1.5 text-sm text-rose-500 hover:text-rose-600 transition-colors">
            <Trash2 size={14} /> Clear all
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 bg-white dark:bg-stone-900 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800 p-6">
            {items.map(item => <CartItem key={item.id} item={item} />)}
          </div>

          {/* Summary */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-stone-900 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800 p-6">
              <h2 className="font-display text-xl font-bold text-stone-900 dark:text-stone-50 mb-5">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-stone-600 dark:text-stone-400">
                  <span>Subtotal ({items.reduce((a, i) => a + i.quantity, 0)} items)</span>
                  <span className="font-medium text-stone-800 dark:text-stone-200">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-600 dark:text-stone-400">
                  <span>Shipping</span>
                  <span className={`font-medium ${shipping === 0 ? 'text-emerald-500' : 'text-stone-800 dark:text-stone-200'}`}>
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-stone-400 dark:text-stone-500">Add ${(50 - subtotal).toFixed(2)} more for free shipping</p>
                )}
                <div className="border-t border-stone-100 dark:border-stone-800 pt-3 flex justify-between font-bold text-lg text-stone-900 dark:text-stone-50">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <button onClick={() => navigate('/checkout')}
                className="w-full mt-6 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-brand-500/20 flex items-center justify-center gap-2">
                Checkout <ArrowRight size={16} />
              </button>
              <Link to="/products" className="block text-center text-sm text-stone-500 dark:text-stone-400 hover:text-brand-500 mt-3 transition-colors">
                Continue Shopping
              </Link>
            </div>

            {/* Promo */}
            <div className="bg-brand-50 dark:bg-brand-950 rounded-2xl p-4 text-center">
              <p className="text-xs font-semibold text-brand-600 dark:text-brand-400">🎉 Free shipping on orders over $50!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
