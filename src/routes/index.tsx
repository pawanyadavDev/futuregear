import { useState, useMemo } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'
import { Search } from "lucide-react"

export const Route = createFileRoute('/')({
  component: ProductsIndex,
})

function ProductsIndex() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))]

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchTerm, selectedCategory])

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      {/* Header / Hero Section */}
      <div className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-orange-500 pb-1 pt-12">
        <div className="bg-zinc-950 px-5 pt-16 pb-12 rounded-b-[3rem]">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-orange-400">
              Future <br /> Gear
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 font-light max-w-2xl mb-12">
              Discover the next generation of urban lifestyle apparel, accessories, and tech.
            </p>
            
            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-full py-4 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-all"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`whitespace-nowrap px-6 py-4 rounded-full font-medium transition-all ${
                      selectedCategory === category
                        ? 'bg-zinc-100 text-zinc-950'
                        : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 border border-zinc-800'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-5 py-24">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-3xl font-bold text-zinc-400 mb-4">No products found</h2>
            <p className="text-zinc-600">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                to="/products/$productId"
                params={{ productId: product.id.toString() }}
                className="group block"
              >
                <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(217,70,239,0.3)] hover:border-fuchsia-500/50">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {product.tags && product.tags.includes('new') && (
                      <div className="absolute top-4 left-4 bg-fuchsia-500 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                        New Arrival
                      </div>
                    )}
                    <div className="absolute bottom-4 right-4 bg-zinc-950/80 backdrop-blur-md text-zinc-50 font-bold py-2 px-4 rounded-full border border-zinc-700">
                      ${product.price.toLocaleString()}
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-fuchsia-400 text-sm font-medium mb-2 uppercase tracking-widest">{product.category}</p>
                    <h2 className="text-2xl font-bold text-zinc-100 mb-2">{product.name}</h2>
                    <p className="text-zinc-400 line-clamp-2 text-sm leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}