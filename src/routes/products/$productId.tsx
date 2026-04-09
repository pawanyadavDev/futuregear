import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import products, { Product } from '@/data/products'
import { BuyButton } from '@/components/BuyButton'
import { ArrowLeft, Check } from 'lucide-react'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find(
      (product) => product.id === +(params as { productId: string }).productId,
    )
    if (!product) {
      throw new Error('Product not found')
    }
    return product
  },
})

function RouteComponent() {
  const product = Route.useLoaderData() as Product
  const [selectedImage, setSelectedImage] = useState(0)
  
  // Track selected variants dynamically based on product variants array
  const initialVariants = product.variants?.reduce((acc: Record<string, string>, variant: { name: string; options: string[] }) => {
    acc[variant.name] = variant.options[0]
    return acc
  }, {}) || {}
  
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(initialVariants)

  const handleVariantSelect = (variantName: string, option: string) => {
    setSelectedVariants(prev => ({
      ...prev,
      [variantName]: option
    }))
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-5">
        
        {/* Back Link */}
        <Link 
          to="/" 
          className="inline-flex items-center text-zinc-400 hover:text-fuchsia-400 mb-12 transition-colors font-medium group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
          Back to Gear
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Gallery Section */}
          <div className="flex flex-col gap-6">
            <div className="aspect-[4/5] w-full rounded-[2rem] overflow-hidden border border-zinc-800 bg-zinc-900 relative">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
              {product.tags && product.tags.includes('limited') && (
                <div className="absolute top-6 right-6 bg-orange-500 text-zinc-50 text-sm font-bold uppercase tracking-widest py-2 px-4 rounded-full shadow-lg shadow-orange-500/30">
                  Limited Edition
                </div>
              )}
            </div>
            
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {product.images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-24 h-32 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === idx ? 'border-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.5)]' : 'border-zinc-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details Section */}
          <div className="flex flex-col">
            <div className="mb-8">
              <p className="text-fuchsia-500 font-bold uppercase tracking-[0.2em] mb-4 text-sm">{product.category}</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight text-zinc-100 uppercase">{product.name}</h1>
              <div className="text-3xl font-bold text-zinc-300 mb-8 flex items-end">
                <span className="text-fuchsia-500 mr-2 text-2xl">$</span>
                {product.price.toLocaleString()}
              </div>
              <p className="text-lg text-zinc-400 leading-relaxed font-light">
                {product.description}
              </p>
            </div>

            <div className="w-full h-px bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800 my-8"></div>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="flex flex-col gap-8 mb-12">
                {product.variants.map((variant: { name: string; options: string[] }) => (
                  <div key={variant.name}>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">{variant.name}</h3>
                    <div className="flex flex-wrap gap-3">
                      {variant.options.map((option: string) => {
                        const isSelected = selectedVariants[variant.name] === option
                        return (
                          <button
                            key={option}
                            onClick={() => handleVariantSelect(variant.name, option)}
                            className={`px-5 py-3 rounded-xl border font-medium text-sm transition-all flex items-center gap-2 ${
                              isSelected
                                ? 'bg-fuchsia-500 border-fuchsia-500 text-white shadow-[0_0_20px_rgba(217,70,239,0.3)]'
                                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
                            }`}
                          >
                            {isSelected && <Check className="w-4 h-4" />}
                            {option}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Actions */}
            <div className="mt-auto pt-8">
              <BuyButton 
                productId={product.id} 
                className="w-full bg-zinc-100 hover:bg-white text-zinc-950 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] border-0 py-5 rounded-2xl text-lg font-bold uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-[0.98]"
              />
              
              <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-zinc-500">
                <div className="flex flex-col gap-1 p-4 bg-zinc-900/50 rounded-xl border border-zinc-800/50">
                  <span className="font-bold text-zinc-300 uppercase tracking-wider">Free Shipping</span>
                  <span>On all orders over $150</span>
                </div>
                <div className="flex flex-col gap-1 p-4 bg-zinc-900/50 rounded-xl border border-zinc-800/50">
                  <span className="font-bold text-zinc-300 uppercase tracking-wider">Returns</span>
                  <span>30-day hassle-free returns</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  )
}