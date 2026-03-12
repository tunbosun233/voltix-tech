'use client'

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function ExitIntent() {
  const [isOpen, setIsOpen] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !isDismissed && !isOpen) {
        setIsOpen(true)
      }
    }

    document.addEventListener('mouseleave', handleMouseLeave)
    return () => document.removeEventListener('mouseleave', handleMouseLeave)
  }, [isDismissed, isOpen, mounted])

  const handleDismiss = () => {
    setIsOpen(false)
    setIsDismissed(true)
  }

  if (!mounted || !isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="glass w-full max-w-md rounded-xl border border-primary/30 p-8 relative animate-fade-in-up">
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 p-2 hover:bg-secondary/20 rounded-lg transition-all duration-300"
        >
          <X size={20} className="text-muted-foreground" />
        </button>

        <h2 className="text-2xl font-bold text-foreground mb-3">Wait! Special Offer Inside</h2>
        <p className="text-muted-foreground mb-6">
          Get <span className="text-accent font-bold">15% off</span> your first purchase with code <span className="text-primary font-mono font-bold">VOLTIX15</span>
        </p>

        <div className="space-y-3">
          <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/shop">Continue Shopping</Link>
          </Button>
          <Button
            onClick={handleDismiss}
            variant="outline"
            className="w-full border-primary/30 text-foreground hover:bg-secondary/20"
          >
            No Thanks
          </Button>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-4">
          Offer valid for new customers only
        </p>
      </div>
    </div>
  )
}
