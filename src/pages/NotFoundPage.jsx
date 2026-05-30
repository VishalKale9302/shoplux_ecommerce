import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="pt-16 min-h-screen flex items-center justify-center px-4">
      <div className="text-center animate-slide-up">
        <h1 className="font-display text-[120px] font-bold text-stone-100 dark:text-stone-800 leading-none select-none">404</h1>
        <h2 className="font-display text-2xl font-bold text-stone-800 dark:text-stone-200 -mt-4 mb-3">Page Not Found</h2>
        <p className="text-stone-500 dark:text-stone-400 mb-8 text-sm max-w-xs mx-auto">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors">
          Go Home <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )
}
