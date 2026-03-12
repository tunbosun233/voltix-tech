'use client'

import Link from 'next/link'
import { ShoppingCart, Search, Menu, X, Zap } from 'lucide-react'
import { useState } from 'react'
import { SearchModal } from '@/components/search-modal'

const LINKS = [
  { name: 'Shop', href: '/shop' },
  { name: 'Features', href: '/#features' },
  { name: 'Deals', href: '/#deals' },
  { name: 'About', href: '/#about' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <>
      {isSearchOpen && <SearchModal />}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            <Link href="/" className="flex items-center gap-2">
              <Zap size={22} className="text-primary fill-primary" />
              <span className="text-xl font-bold text-foreground">Voltix</span>
            </Link>

            <div className="hidden md:flex gap-6">
              {LINKS.map((l) => (
                <Link key={l.name} href={l.href} className="text-sm font-medium hover:text-primary transition-colors">
                  {l.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button onClick={() => setIsSearchOpen(true)} className="hover:text-primary">
                <Search size={20} />
              </button>
              
              <Link href="/cart" className="relative hover:text-primary">
                <ShoppingCart size={20} />
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-[10px] text-white rounded-full flex items-center justify-center font-bold">0</span>
              </Link>

              <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden border-t border-border bg-background p-4 space-y-2">
            {LINKS.map((l) => (
              <Link key={l.name} href={l.href} onClick={() => setIsOpen(false)} className="block py-2 text-foreground">
                {l.name}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </>
  )
}