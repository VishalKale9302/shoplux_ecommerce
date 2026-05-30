import { useDispatch, useSelector } from 'react-redux'
import { setSelectedCategory, setSortBy } from '../../store/slices/productSlice'
import { fetchProductsByCategory, fetchProducts } from '../../store/slices/productSlice'
import { SlidersHorizontal } from 'lucide-react'

export default function ProductFilters() {
  const dispatch = useDispatch()
  const { categories, selectedCategory, sortBy } = useSelector(s => s.products)

  const handleCategory = (cat) => {
    dispatch(setSelectedCategory(cat))
    if (cat === 'all') dispatch(fetchProducts())
    else dispatch(fetchProductsByCategory(cat))
  }

  const allCats = ['all', ...categories]

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-8">
      <div className="flex items-center gap-2 text-sm font-medium text-stone-500 dark:text-stone-400 shrink-0">
        <SlidersHorizontal size={16} /> Filters
      </div>
      <div className="flex flex-wrap gap-2 flex-1">
        {allCats.map(cat => (
          <button key={cat} onClick={() => handleCategory(cat)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-full capitalize transition-all ${selectedCategory === cat ? 'bg-brand-500 text-white shadow-sm' : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700 hover:border-brand-300 hover:text-brand-600'}`}>
            {cat === 'all' ? 'All' : cat.replace("men's clothing", "Men's").replace("women's clothing", "Women's").replace('jewelery', 'Jewelry')}
          </button>
        ))}
      </div>
      <select value={sortBy} onChange={e => dispatch(setSortBy(e.target.value))}
        className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg text-stone-700 dark:text-stone-300 focus:outline-none focus:ring-2 focus:ring-brand-400 shrink-0">
        <option value="default">Default</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating">Top Rated</option>
        <option value="name">Name A-Z</option>
      </select>
    </div>
  )
}
