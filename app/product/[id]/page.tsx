'use client'

import { Navbar } from '@/components/navbar'
import { products } from '@/lib/products'
import { Button } from '@/components/ui/button'
import { Heart, Share2, ChevronLeft, ChevronRight, Check } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ProductCard } from '@/components/product-card'
import { useCart } from '@/lib/cart-context'

export default function ProductPage() {
  const params = useParams()
  const router = useRouter()
  const { addItem } = useCart()
  const productId = params.id as string
  const product = products.find(p => p.id === productId)
  const [quantity, setQuantity] = useState(1)
  const [isFavorited, setIsFavorited] = useState(false)
  const [activeImage, setActiveImage] = useState(0)
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews' | 'description'>('specs')
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    if (product) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.image,
      })
      setAdded(true)
      setTimeout(() => setAdded(false), 2000)
    }
  }

  const handleCheckout = () => {
    if (product) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.image,
      })
      router.push('/checkout')
    }
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Product Not Found</h1>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/shop">Back to Shop</Link>
          </Button>
        </div>
      </main>
    )
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const reviews = [
    { author: 'Michael J.', rating: 5, text: 'Absolutely outstanding product! Exceeded my expectations.' },
    { author: 'Sarah L.', rating: 5, text: 'Great quality and fast shipping. Highly recommend!' },
    { author: 'David K.', rating: 4, text: 'Very good product, minor issues but overall satisfied.' },
  ]

  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Product Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex gap-2 text-sm text-muted-foreground mb-8">
            <Link href="/shop" className="hover:text-primary transition-all duration-300">Shop</Link>
            <span>/</span>
            <Link href={`/shop?category=${product.category}`} className="hover:text-primary transition-all duration-300">
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Product Gallery */}
            <div>
              <div className="mb-4 relative overflow-hidden rounded-xl bg-card border border-border h-96 flex items-center justify-center">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2">
                {[0, 1, 2].map((idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                      activeImage === idx ? 'border-primary' : 'border-border'
                    }`}
                  >
                    <Image
                      src={product.image}
                      alt={`${product.name} view ${idx + 1}`}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-accent bg-accent/20 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                  {discount > 0 && (
                    <span className="text-sm font-bold text-white bg-accent px-3 py-1 rounded-full">
                      Save {discount}%
                    </span>
                  )}
                </div>
                <h1 className="text-4xl font-bold text-foreground mb-2">{product.name}</h1>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    {'⭐'.repeat(Math.floor(product.rating))}
                    <span className="text-muted-foreground text-sm ml-2">({product.reviews} reviews)</span>
                  </div>
                  <span className={`text-sm font-semibold ${product.inStock ? 'text-green-500' : 'text-destructive'}`}>
                    {product.inStock ? '✓ In Stock' : 'Out of Stock'}
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-5xl font-bold text-foreground">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-2xl text-muted-foreground line-through">${product.originalPrice}</span>
                )}
              </div>

              {/* Description */}
              <p className="text-lg text-muted-foreground mb-8">{product.description}</p>

              {/* Features */}
              <div className="bg-secondary/10 rounded-lg p-6 mb-8 border border-border">
                <h3 className="text-lg font-semibold text-foreground mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {Object.entries(product.specs).slice(0, 4).map(([key, value]) => (
                    <li key={key} className="flex items-center gap-3">
                      <Check className="text-primary" size={20} />
                      <span className="text-foreground"><strong>{key}:</strong> {value}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Purchase Section */}
              <div className="space-y-4 mb-8">
                <div className="flex gap-4">
                  <div className="flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 hover:bg-secondary/20 transition-all duration-300"
                    >
                      −
                    </button>
                    <span className="px-6 py-2 text-foreground font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 hover:bg-secondary/20 transition-all duration-300"
                    >
                      +
                    </button>
                  </div>
                  <Button
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    className={`flex-1 py-6 text-lg transition-all duration-300 ${
                      added
                        ? 'bg-green-600 text-white'
                        : 'bg-primary text-primary-foreground hover:bg-primary/90'
                    }`}
                  >
                    {added ? '✓ Added to Cart' : 'Add to Cart'}
                  </Button>
                </div>

                <Button
                  onClick={handleCheckout}
                  disabled={!product.inStock}
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-6 text-lg"
                >
                  Buy Now
                </Button>

                <div className="flex gap-4">
                  <button
                    onClick={() => setIsFavorited(!isFavorited)}
                    className="flex-1 border border-border rounded-lg py-3 transition-all duration-300 hover:bg-secondary/20 flex items-center justify-center gap-2"
                  >
                    <Heart
                      size={20}
                      className={isFavorited ? 'fill-accent text-accent' : 'text-muted-foreground'}
                    />
                    <span className="text-foreground">Save</span>
                  </button>
                  <button className="flex-1 border border-border rounded-lg py-3 transition-all duration-300 hover:bg-secondary/20 flex items-center justify-center gap-2">
                    <Share2 size={20} className="text-muted-foreground" />
                    <span className="text-foreground">Share</span>
                  </button>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: '🛡️', text: '100% Secure' },
                  { icon: '🚚', text: 'Free Shipping' },
                  { icon: '↩️', text: '30-Day Return' },
                ].map((badge, idx) => (
                  <div key={idx} className="text-center p-3 bg-secondary/10 rounded-lg border border-border">
                    <div className="text-2xl mb-1">{badge.icon}</div>
                    <p className="text-xs text-muted-foreground">{badge.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Details Tabs */}
          <div className="border-b border-border mb-8">
            <div className="flex gap-8">
              {['specs', 'reviews', 'description'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`py-4 border-b-2 transition-all duration-300 capitalize ${
                    activeTab === tab
                      ? 'border-primary text-foreground'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="mb-16">
            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="border-b border-border pb-4">
                    <dt className="text-foreground font-semibold mb-2">{key}</dt>
                    <dd className="text-muted-foreground">{value}</dd>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {reviews.map((review, idx) => (
                  <div key={idx} className="border-b border-border pb-6">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-foreground font-semibold">{review.author}</p>
                        <div className="flex gap-1 mt-1">
                          {'⭐'.repeat(review.rating)}
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground">{review.text}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'description' && (
              <div className="prose prose-invert max-w-none">
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  This premium product combines cutting-edge technology with exceptional design. Perfect for professionals and enthusiasts alike. Each unit undergoes rigorous quality testing to ensure it meets our high standards.
                </p>
              </div>
            )}
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">Related Products</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
