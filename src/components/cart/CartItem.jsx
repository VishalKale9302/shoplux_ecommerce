import { useDispatch } from 'react-redux'
import { removeFromCart, updateQuantity } from '../../store/slices/cartSlice'
import { Trash2, Minus, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function CartItem({ item }) {
  const dispatch = useDispatch()

  return (
    <div className="flex gap-4 py-5 border-b border-stone-100 dark:border-stone-800 last:border-0 animate-slide-up">
      <Link to={`/products/${item.id}`} className="w-20 h-20 bg-stone-50 dark:bg-stone-800 rounded-xl flex items-center justify-center shrink-0 hover:opacity-80 transition-opacity">
        <img src={item.image} alt={item.title} className="max-w-full max-h-full object-contain p-2" />
      </Link>
      <div className="flex-1 min-w-0">
        <Link to={`/products/${item.id}`} className="text-sm font-medium text-stone-800 dark:text-stone-200 line-clamp-2 hover:text-brand-500 transition-colors">{item.title}</Link>
        <p className="text-xs text-stone-400 dark:text-stone-500 mt-0.5 capitalize">{item.category}</p>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2 bg-stone-100 dark:bg-stone-800 rounded-lg p-1">
            <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))} className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white dark:hover:bg-stone-700 transition-colors text-stone-600 dark:text-stone-300">
              <Minus size={13} />
            </button>
            <span className="w-6 text-center text-sm font-bold text-stone-800 dark:text-stone-200">{item.quantity}</span>
            <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))} className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white dark:hover:bg-stone-700 transition-colors text-stone-600 dark:text-stone-300">
              <Plus size={13} />
            </button>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-base font-bold text-stone-900 dark:text-stone-50">${(item.price * item.quantity).toFixed(2)}</span>
            <button onClick={() => { dispatch(removeFromCart(item.id)); toast.success('Removed from cart') }} className="p-1.5 text-stone-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950 rounded-lg transition-colors">
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
