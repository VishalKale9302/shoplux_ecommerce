import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle, Lock, CreditCard, MapPin, User } from 'lucide-react'
import { clearCart } from '../store/slices/cartSlice'
import toast from 'react-hot-toast'

const steps = ['Shipping', 'Payment', 'Review']

export default function CheckoutPage() {
  const { items } = useSelector(s => s.cart)
  const { user } = useSelector(s => s.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [ordered, setOrdered] = useState(false)

  const [shipping, setShipping] = useState({ firstName: '', lastName: '', address: '', city: '', zip: '', country: 'US' })
  const [payment, setPayment] = useState({ card: '', name: '', expiry: '', cvv: '' })

  const subtotal = items.reduce((acc, i) => acc + i.price * i.quantity, 0)
  const total = subtotal > 50 ? subtotal : subtotal + 9.99

  const handleOrder = () => {
    dispatch(clearCart())
    setOrdered(true)
    toast.success('Order placed successfully!')
  }

  if (ordered) return (
    <div className="pt-16 min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md animate-slide-up">
        <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-emerald-500" />
        </div>
        <h2 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50 mb-3">Order Confirmed!</h2>
        <p className="text-stone-500 dark:text-stone-400 mb-2">Thank you for your purchase!</p>
        <p className="text-sm text-stone-400 dark:text-stone-500 mb-8">A confirmation email has been sent to {user?.email}</p>
        <div className="flex gap-3 justify-center">
          <Link to="/" className="px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors">Back to Home</Link>
          <Link to="/products" className="px-6 py-3 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 font-semibold rounded-xl hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors">Shop More</Link>
        </div>
      </div>
    </div>
  )

  if (items.length === 0) return (
    <div className="pt-16 min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-stone-500 dark:text-stone-400 mb-4">Your cart is empty.</p>
        <Link to="/products" className="text-brand-500 font-semibold">Go shopping</Link>
      </div>
    </div>
  )

  const input = (label, val, onChange, type='text', placeholder='') => (
    <div>
      <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">{label}</label>
      <input type={type} value={val} onChange={onChange} placeholder={placeholder}
        className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 text-stone-900 dark:text-stone-100 placeholder-stone-400 transition" />
    </div>
  )

  return (
    <div className="pt-16 min-h-screen bg-stone-50 dark:bg-stone-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50 mb-8 flex items-center gap-2">
          <Lock size={24} className="text-brand-500" /> Secure Checkout
        </h1>

        {/* Steps */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${i <= step ? 'bg-brand-500 text-white' : 'bg-stone-200 dark:bg-stone-700 text-stone-500'}`}>{i + 1}</div>
              <span className={`text-sm font-medium ${i === step ? 'text-brand-500' : 'text-stone-400 dark:text-stone-500'}`}>{s}</span>
              {i < steps.length - 1 && <div className={`w-12 h-0.5 mx-1 rounded ${i < step ? 'bg-brand-500' : 'bg-stone-200 dark:bg-stone-700'}`} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-100 dark:border-stone-800 p-6 shadow-sm">
              {step === 0 && (
                <div className="space-y-5 animate-fade-in">
                  <h2 className="font-semibold text-stone-900 dark:text-stone-50 flex items-center gap-2"><MapPin size={18} className="text-brand-500" /> Shipping Address</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {input('First Name', shipping.firstName, e => setShipping({...shipping, firstName: e.target.value}), 'text', 'John')}
                    {input('Last Name', shipping.lastName, e => setShipping({...shipping, lastName: e.target.value}), 'text', 'Doe')}
                  </div>
                  {input('Address', shipping.address, e => setShipping({...shipping, address: e.target.value}), 'text', '123 Main Street')}
                  <div className="grid grid-cols-2 gap-4">
                    {input('City', shipping.city, e => setShipping({...shipping, city: e.target.value}), 'text', 'New York')}
                    {input('ZIP Code', shipping.zip, e => setShipping({...shipping, zip: e.target.value}), 'text', '10001')}
                  </div>
                  <button onClick={() => setStep(1)} className="w-full py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors">
                    Continue to Payment
                  </button>
                </div>
              )}
              {step === 1 && (
                <div className="space-y-5 animate-fade-in">
                  <h2 className="font-semibold text-stone-900 dark:text-stone-50 flex items-center gap-2"><CreditCard size={18} className="text-brand-500" /> Payment Details</h2>
                  {input('Card Number', payment.card, e => setPayment({...payment, card: e.target.value}), 'text', '•••• •••• •••• ••••')}
                  {input('Name on Card', payment.name, e => setPayment({...payment, name: e.target.value}), 'text', 'John Doe')}
                  <div className="grid grid-cols-2 gap-4">
                    {input('Expiry', payment.expiry, e => setPayment({...payment, expiry: e.target.value}), 'text', 'MM/YY')}
                    {input('CVV', payment.cvv, e => setPayment({...payment, cvv: e.target.value}), 'text', '•••')}
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setStep(0)} className="flex-1 py-3.5 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 font-semibold rounded-xl hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors">
                      Back
                    </button>
                    <button onClick={() => setStep(2)} className="flex-1 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors">
                      Review Order
                    </button>
                  </div>
                </div>
              )}
              {step === 2 && (
                <div className="space-y-5 animate-fade-in">
                  <h2 className="font-semibold text-stone-900 dark:text-stone-50">Review Your Order</h2>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {items.map(item => (
                      <div key={item.id} className="flex items-center gap-3 py-2 border-b border-stone-50 dark:border-stone-800 last:border-0">
                        <img src={item.image} alt={item.title} className="w-12 h-12 object-contain bg-stone-50 dark:bg-stone-800 rounded-lg p-1" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-stone-800 dark:text-stone-200 line-clamp-1">{item.title}</p>
                          <p className="text-xs text-stone-500">Qty: {item.quantity}</p>
                        </div>
                        <span className="text-sm font-bold text-stone-900 dark:text-stone-50">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setStep(1)} className="flex-1 py-3.5 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 font-semibold rounded-xl hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors">Back</button>
                    <button onClick={handleOrder} className="flex-1 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-emerald-500/20">
                      Place Order · ${total.toFixed(2)}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Summary */}
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-100 dark:border-stone-800 p-6 shadow-sm h-fit">
            <h3 className="font-semibold text-stone-900 dark:text-stone-50 mb-4">Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-stone-600 dark:text-stone-400">
                <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-stone-600 dark:text-stone-400">
                <span>Shipping</span>
                <span className={subtotal > 50 ? 'text-emerald-500 font-medium' : ''}>{subtotal > 50 ? 'FREE' : '$9.99'}</span>
              </div>
              <div className="border-t border-stone-100 dark:border-stone-800 pt-3 flex justify-between font-bold text-lg text-stone-900 dark:text-stone-50">
                <span>Total</span><span>${total.toFixed(2)}</span>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
              <Lock size={12} /> Secured with 256-bit SSL encryption
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
