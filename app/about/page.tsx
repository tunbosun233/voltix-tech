import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight, Users, Zap, Globe } from 'lucide-react'

export default function About() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 px-4 bg-secondary/10 border-b border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-foreground mb-6">About Voltix Tech</h1>
          <p className="text-xl text-muted-foreground">
            We're passionate about bringing the latest technology innovations to everyone. Our mission is to make premium tech accessible and affordable.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8">Our Story</h2>
          <div className="space-y-6 text-muted-foreground">
            <p>
              Founded in 2020, Voltix Tech started with a simple vision: to connect tech enthusiasts with the best products on the market. What began as a small curated selection has grown into a comprehensive tech marketplace serving thousands of customers worldwide.
            </p>
            <p>
              We carefully select every product in our inventory to ensure quality, performance, and value. Our team of tech experts test products personally to guarantee we only recommend what we love.
            </p>
            <p>
              Today, Voltix Tech is synonymous with premium quality, excellent customer service, and innovative solutions for modern tech needs.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-secondary/10 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass p-8 rounded-xl border border-primary/20">
              <Users className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-4">Customer First</h3>
              <p className="text-muted-foreground">
                Every decision we make is centered around our customers' needs and satisfaction.
              </p>
            </div>

            <div className="glass p-8 rounded-xl border border-primary/20">
              <Zap className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-4">Innovation</h3>
              <p className="text-muted-foreground">
                We stay at the forefront of technology trends to bring you the latest innovations.
              </p>
            </div>

            <div className="glass p-8 rounded-xl border border-primary/20">
              <Globe className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-4">Global Excellence</h3>
              <p className="text-muted-foreground">
                We source from the best brands worldwide to offer unparalleled quality and variety.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">5K+</div>
              <p className="text-muted-foreground">Happy Customers</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <p className="text-muted-foreground">Products</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <p className="text-muted-foreground">Support</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <p className="text-muted-foreground">Brands</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-secondary/10 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Ready to Explore?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Start shopping and discover your next favorite tech product
          </p>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 h-auto text-lg">
            <Link href="/shop">
              Shop Now
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/20 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2026 Voltix Tech. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
