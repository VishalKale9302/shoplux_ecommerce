import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { fetchProducts, fetchCategories, setSearchQuery, setSelectedCategory, fetchProductsByCategory } from '../store/slices/productSlice'
import ProductCard from '../components/product/ProductCard'
import ProductFilters from '../components/product/ProductFilters'
import Spinner from '../components/common/Spinner'
import { useDebounce } from '../hooks/useDebounce'

export default function ProductListingPage() {
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()
  const { items, loading, error, searchQuery, selectedCategory, sortBy } = useSelector(s => s.products)
  const [localSearch, setLocalSearch] = useState(searchQuery)
  const debounced = useDebounce(localSearch, 400)

  useEffect(() => {
    dispatch(fetchCategories())
    const cat = searchParams.get('category')
    if (cat) {
      dispatch(setSelectedCategory(cat))
      dispatch(fetchProductsByCategory(cat))
    } else {
      dispatch(fetchProducts())
    }
  }, [])

  useEffect(() => { dispatch(setSearchQuery(debounced)) }, [debounced])

  const filtered = items
    .filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      if (sortBy === 'rating') return b.rating?.rate - a.rating?.rate
      if (sortBy === 'name') return a.title.localeCompare(b.title)
      return 0
    })

  return (
    <div className="pt-16 min-h-screen">
      {/* Header */}
      <div className="bg-white dark:bg-stone-900 border-b border-stone-100 dark:border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50 mb-4">All Products</h1>
          {/* Search */}
          <div className="relative max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={localSearch}
              onChange={e => setLocalSearch(e.target.value)}
              className="w-full pl-9 pr-9 py-2.5 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 text-stone-900 dark:text-stone-100 placeholder-stone-400 transition"
            />
            {localSearch && (
              <button onClick={() => { setLocalSearch(''); dispatch(setSearchQuery('')) }} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProductFilters />

        {loading ? <Spinner /> : error ? (
          <div className="text-center py-20 text-rose-500">{error}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-stone-400 dark:text-stone-500 text-lg">No products found</p>
            <p className="text-stone-300 dark:text-stone-600 text-sm mt-1">Try adjusting your search or filters</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-stone-500 dark:text-stone-400 mb-6">{filtered.length} products found</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
