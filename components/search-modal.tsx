'use client'

import { useState, useEffect } from 'react'
import { Search, X } from 'lucide-react'
import { products } from '@/lib/products'
import Link from 'next/link'

export function SearchModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<typeof products>([])

  useEffect(() => {
    if (query.trim()) {
      const filtered = products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
      setResults(filtered)
    } else {
      setResults([])
    }
  }, [query])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setIsOpen(!isOpen)
      }
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-20">
      <div className="w-full max-w-2xl glass rounded-2xl border border-primary/30 shadow-2xl">
        <div className="flex items-center gap-3 px-6 py-4 border-b border-border">
          <Search size={20} className="text-muted-foreground" />
          <input
            autoFocus
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
          />
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-secondary/20 rounded-lg transition-all duration-300"
          >
            <X size={20} className="text-muted-foreground" />
          </button>
        </div>

        {results.length > 0 && (
          <div className="max-h-96 overflow-y-auto">
            {results.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-4 p-4 border-b border-border hover:bg-secondary/10 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/30" />
                <div className="flex-1">
                  <p className="font-semibold text-foreground text-sm">{product.name}</p>
                  <p className="text-xs text-muted-foreground">${product.price}</p>
                </div>
              </Link>
            ))}
          </div>
        )}

        {query && results.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            <p>No products found</p>
          </div>
        )}

        <div className="px-6 py-3 border-t border-border bg-secondary/10 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Press ESC to close</span>
          <span className="text-xs text-muted-foreground">View all results</span>
        </div>
      </div>
    </div>
  )
}
