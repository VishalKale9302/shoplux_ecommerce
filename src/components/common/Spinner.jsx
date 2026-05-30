export default function Spinner({ size = 'md' }) {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' }
  return (
    <div className="flex justify-center items-center py-16">
      <div className={`${sizes[size]} border-2 border-stone-200 dark:border-stone-700 border-t-brand-500 rounded-full animate-spin`} />
    </div>
  )
}
