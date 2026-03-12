'use client'

import { Navbar } from '@/components/navbar'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/products'
import { Button } from '@/components/ui/button'
import { ChevronDown } from 'lucide-react'
import { useState, useMemo } from 'react'

type SortOption = 'relevance' | 'price-low' | 'price-high' | 'rating' | 'newest'

export default function ShopPage() {
  const [sortBy, setSortBy] = useState<SortOption>('relevance')
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)

  const categories = Array.from(new Set(products.map(p => p.category)))

  const filteredAndSorted = useMemo(() => {
    let filtered = products.filter(product => {
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category)
      return matchesPrice && matchesCategory
    })

    let sorted = [...filtered]
    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        sorted.reverse()
        break
      default:
        break
    }

    return sorted
  }, [sortBy, priceRange, selectedCategories])

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <section className="border-b border-border py-12 bg-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Shop</h1>
          <p className="text-muted-foreground">Browse our complete collection of premium tech products</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className={`lg:block ${showFilters ? 'block' : 'hidden'}`}>
            <div className="space-y-8">
              {/* Price Filter */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Price Range</h3>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full accent-primary"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Categories</h3>
                <div className="space-y-3">
                  {categories.map(category => (
                    <label key={category} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category)}
                        onChange={() => toggleCategory(category)}
                        className="w-4 h-4 rounded border-border bg-input accent-primary"
                      />
                      <span className="text-foreground group-hover:text-primary transition-all duration-300">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {(selectedCategories.length > 0 || priceRange[1] < 1000) && (
                <Button
                  onClick={() => {
                    setSelectedCategories([])
                    setPriceRange([0, 1000])
                  }}
                  variant="outline"
                  className="w-full border-primary/30 text-foreground hover:bg-secondary/20"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Top Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <div>
                <p className="text-muted-foreground">
                  Showing <span className="font-semibold text-foreground">{filteredAndSorted.length}</span> products
                </p>
              </div>

              <div className="flex gap-4 w-full sm:w-auto">
                {/* Mobile Filter Toggle */}
                <Button
                  onClick={() => setShowFilters(!showFilters)}
                  variant="outline"
                  className="lg:hidden border-primary/30 text-foreground hover:bg-secondary/20"
                >
                  Filters
                </Button>

                {/* Sort Dropdown */}
                <div className="relative flex-1 sm:flex-none">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="w-full px-4 py-2 rounded-lg bg-input border border-border text-foreground outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300 appearance-none pr-10"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rating</option>
                    <option value="newest">Newest</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3 text-muted-foreground pointer-events-none" size={18} />
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {filteredAndSorted.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredAndSorted.map((product, idx) => (
                  <div
                    key={product.id}
                    style={{ animationDelay: `${idx * 50}ms` }}
                    className="animate-fade-in-up"
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-2xl font-semibold text-foreground mb-2">No products found</p>
                <p className="text-muted-foreground mb-8">Try adjusting your filters</p>
                <Button
                  onClick={() => {
                    setSelectedCategories([])
                    setPriceRange([0, 1000])
                    setSortBy('relevance')
                  }}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Reset Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
