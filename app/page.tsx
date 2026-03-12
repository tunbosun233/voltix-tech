'use client'

import { Navbar } from '@/components/navbar'
import { ExitIntent } from '@/components/exit-intent'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/products'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight, Zap, Shield, Truck, RotateCcw } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 34, seconds: 56 })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev
        seconds--
        if (seconds < 0) {
          seconds = 59
          minutes--
          if (minutes < 0) {
            minutes = 59
            hours--
            if (hours < 0) {
              hours = 23
            }
          }
        }
        return { hours, minutes, seconds }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const featuredProducts = products.filter(p => p.featured)
  const testimonials = [
    {
      author: 'Alex Chen',
      text: 'Voltix Tech products are exceptional quality. The customer service is outstanding!',
      rating: 5,
    },
    {
      author: 'Jordan Smith',
      text: "Best tech retailer I've shopped from. Fast shipping and great prices.",
      rating: 5,
    },
    {
      author: 'Emma Rodriguez',
      text: 'Love the premium selection and knowledgeable staff. Highly recommended!',
      rating: 5,
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <ExitIntent />
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-block mb-4 px-4 py-2 rounded-full bg-secondary/30 border border-primary/30">
                <span className="text-accent text-sm font-semibold">🚀 Premium Tech Store</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Experience the Future of Technology
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Discover cutting-edge gadgets and innovations that redefine how you work, play, and connect. Quality meets affordability at Voltix Tech.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 h-auto">
                  <Link href="/shop">
                    Shop Now
                    <ArrowRight className="ml-2" size={20} />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="text-lg px-8 py-6 h-auto border-primary/30 text-foreground hover:bg-secondary/20">
                  <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </div>

            {/* --- Updated Image Section (Replaced 🔮 with ab.jpg) --- */}
            <div className="relative h-96 lg:h-[500px] animate-slide-in-right hidden lg:block">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 p-2 border border-primary/20 overflow-hidden shadow-2xl shadow-primary/10">
                <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#0D1117]">
                  <Image 
                    src="/ab.jpg" 
                    alt="Premium Technology Showcase" 
                    fill 
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flash Deals Countdown */}
      <section className="py-16 bg-secondary/10 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Flash Sale</h2>
              <p className="text-muted-foreground">Limited time offers on selected products</p>
            </div>
            <div className="flex gap-4 text-center">
              <div className="glass p-4 rounded-lg min-w-24">
                <div className="text-2xl font-bold text-primary">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="text-xs text-muted-foreground">Hours</div>
              </div>
              <span className="text-2xl font-bold text-muted-foreground">:</span>
              <div className="glass p-4 rounded-lg min-w-24">
                <div className="text-2xl font-bold text-primary">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="text-xs text-muted-foreground">Minutes</div>
              </div>
              <span className="text-2xl font-bold text-muted-foreground">:</span>
              <div className="glass p-4 rounded-lg min-w-24">
                <div className="text-2xl font-bold text-primary">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="text-xs text-muted-foreground">Seconds</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products - Updated to center 3 items */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Featured Products</h2>
            <p className="text-lg text-muted-foreground">Handpicked selections from our premium collection</p>
          </div>

          <div className="flex justify-center">
            {/* Changed lg:grid-cols-4 to lg:grid-cols-3 and added max-width for better centering */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
              {featuredProducts.map((product, idx) => (
                <div key={product.id} style={{ animationDelay: `${idx * 100}ms` }} className="animate-fade-in-up flex justify-center">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center mt-12">
            <Button asChild className="bg-secondary text-foreground hover:bg-secondary/80 px-8 py-6 h-auto">
              <Link href="/shop">
                View All Products
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="features" className="py-20 bg-secondary/10 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose Voltix Tech?</h2>
            <p className="text-lg text-muted-foreground">Industry-leading features and commitment to excellence</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: 'Fast Shipping', desc: 'Free shipping on orders over $50' },
              { icon: Shield, title: 'Secure', desc: '100% secure transactions with SSL' },
              { icon: RotateCcw, title: '30-Day Returns', desc: 'Hassle-free returns within 30 days' },
              { icon: Truck, title: '24/7 Support', desc: 'Dedicated customer support team' },
            ].map((item, idx) => (
              <div key={idx} className="glass p-8 rounded-xl border border-primary/20 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:shadow-blue-500/30">
                <item.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Shop by Category</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Audio', 'Displays', 'Cameras'].map((category, idx) => (
              <Link key={category} href={`/shop?category=${category}`}>
                <div className="glass p-8 rounded-xl border border-primary/20 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer h-48 flex items-center justify-center text-center group">
                  <div>
                    <div className="text-5xl mb-4">
                      {category === 'Audio' && '🎧'}
                      {category === 'Displays' && '🖥️'}
                      {category === 'Cameras' && '📷'}
                    </div>
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-all duration-300">{category}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary/10 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Customer Testimonials</h2>
            <p className="text-lg text-muted-foreground">Trusted by thousands of satisfied customers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="glass p-8 rounded-xl border border-primary/20">
                <div className="flex gap-1 mb-4">
                  {Array(testimonial.rating).fill(0).map((_, i) => (
                    <span key={i} className="text-2xl">⭐</span>
                  ))}
                </div>
                <p className="text-foreground mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-primary">{testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Email Capture */}
      <section className="py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass p-12 rounded-2xl border border-primary/30 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Stay Updated</h2>
            <p className="text-muted-foreground mb-8">Get the latest products and exclusive offers delivered to your inbox.</p>
            <div className="flex gap-3 flex-col sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
            />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 h-auto">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-lg font-bold text-foreground mb-4">Voltix Tech</h3>
              <p className="text-muted-foreground">Premium tech products and innovations for the modern lifestyle.</p>
            </div>
            <div>
              <h4 className="text-foreground font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-muted-foreground hover:[&_a]:text-primary transition-all duration-300">
                <li><Link href="/shop">All Products</Link></li>
                <li><Link href="/shop?category=Audio">Audio</Link></li>
                <li><Link href="/shop?category=Displays">Displays</Link></li>
                <li><Link href="/shop?category=Cameras">Cameras</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground hover:[&_a]:text-primary transition-all duration-300">
                <li><Link href="#about">About Us</Link></li>
                <li><Link href="#careers">Careers</Link></li>
                <li><Link href="#press">Press</Link></li>
                <li><Link href="#blog">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-muted-foreground hover:[&_a]:text-primary transition-all duration-300">
                <li><Link href="/contact">Contact</Link></li>
                <li><Link href="#faq">FAQ</Link></li>
                <li><Link href="#docs">Documentation</Link></li>
                <li><Link href="#status">Status</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-muted-foreground">
            <p>&copy; 2026 Voltix Tech. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}