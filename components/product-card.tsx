'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Product } from '@/lib/products'
import { useState } from 'react'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isFavorited, setIsFavorited] = useState(false)
  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0

  return (
    <div className="group">
      <Link href={`/product/${product.id}`}>
        <div className="relative overflow-hidden rounded-xl bg-card border border-border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-64">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-all duration-300 group-hover:scale-110"
          />
          {discount > 0 && (
            <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
              -{discount}%
            </div>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-foreground font-semibold">Out of Stock</span>
            </div>
          )}
        </div>
      </Link>

      <div className="mt-4">
        <Link href={`/product/${product.id}`} className="group/link">
          <h3 className="text-foreground font-semibold text-lg line-clamp-2 group-hover/link:text-primary transition-all duration-300">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center">
            {'⭐'.repeat(Math.floor(product.rating))}
            <span className="text-muted-foreground text-sm ml-1">({product.reviews})</span>
          </div>
        </div>

        <div className="flex items-baseline gap-2 mt-3">
          <span className="text-2xl font-bold text-foreground">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
          )}
        </div>

        <div className="flex gap-2 mt-4">
          <Button
            asChild
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300"
          >
            <Link href={`/product/${product.id}`}>
              Add to Cart
            </Link>
          </Button>
          <button
            onClick={() => setIsFavorited(!isFavorited)}
            className="p-2 rounded-lg border border-border hover:bg-secondary/20 transition-all duration-300"
          >
            <Heart
              size={20}
              className={isFavorited ? 'fill-accent text-accent' : 'text-muted-foreground'}
            />
          </button>
        </div>
      </div>
    </div>
  )
}
