'use client'

import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'
import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { ChevronRight } from 'lucide-react'

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart()
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [processing, setProcessing] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handlePlaceOrder = async () => {
    setProcessing(true)
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    setOrderPlaced(true)
    clearCart()
  }

  if (!items.length && !orderPlaced) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <section className="py-20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-foreground mb-2">Your Cart is Empty</h1>
              <p className="text-muted-foreground text-lg mb-8">Add items before checking out</p>
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/shop">Continue Shopping</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  if (orderPlaced) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <section className="py-20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 bg-green-600/20 rounded-full flex items-center justify-center">
                  <span className="text-6xl">✓</span>
                </div>
              </div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Order Placed Successfully!</h1>
              <p className="text-muted-foreground text-lg mb-4">Thank you for your purchase</p>
              <p className="text-muted-foreground mb-8">Order confirmation has been sent to {formData.email}</p>
              <div className="bg-secondary/20 rounded-lg p-6 mb-8 border border-border">
                <p className="text-sm text-muted-foreground mb-2">Order ID</p>
                <p className="text-2xl font-bold text-foreground">#VT{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
              </div>
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/shop">Continue Shopping</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  const shipping = 10
  const tax = Math.round(total * 0.08)
  const finalTotal = total + shipping + tax

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Progress Steps */}
              <div className="flex items-center gap-4 mb-8">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                      s <= step ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
                    }`}>
                      {s}
                    </div>
                    {s < 3 && <div className={`w-8 h-1 transition-all duration-300 ${s < step ? 'bg-primary' : 'bg-secondary'}`}></div>}
                  </div>
                ))}
              </div>

              {/* Shipping Info */}
              {step === 1 && (
                <div className="space-y-6 mb-8">
                  <h2 className="text-2xl font-bold text-foreground">Shipping Address</h2>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50"
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50"
                  />

                  <input
                    type="text"
                    name="address"
                    placeholder="Street Address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50"
                  />

                  <div className="grid grid-cols-3 gap-4">
                    <input
                      type="text"
                      name="city"
                      placeholder="City"
                      value={formData.city}
                      onChange={handleChange}
                      className="px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50"
                    />
                    <input
                      type="text"
                      name="state"
                      placeholder="State"
                      value={formData.state}
                      onChange={handleChange}
                      className="px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50"
                    />
                    <input
                      type="text"
                      name="zip"
                      placeholder="ZIP Code"
                      value={formData.zip}
                      onChange={handleChange}
                      className="px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>

                  <Button
                    onClick={() => setStep(2)}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3"
                  >
                    Continue to Payment <ChevronRight size={20} className="ml-2" />
                  </Button>
                </div>
              )}

              {/* Payment Info */}
              {step === 2 && (
                <div className="space-y-6 mb-8">
                  <h2 className="text-2xl font-bold text-foreground">Payment Method</h2>
                  
                  <input
                    type="text"
                    name="cardName"
                    placeholder="Cardholder Name"
                    value={formData.cardName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50"
                  />

                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="4242 4242 4242 4242"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    maxLength={19}
                    className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50"
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="expiry"
                      placeholder="MM/YY"
                      value={formData.expiry}
                      onChange={handleChange}
                      maxLength={5}
                      className="px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50"
                    />
                    <input
                      type="text"
                      name="cvv"
                      placeholder="CVV"
                      value={formData.cvv}
                      onChange={handleChange}
                      maxLength={4}
                      className="px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>

                  <div className="flex gap-4">
                    <Button
                      onClick={() => setStep(1)}
                      variant="outline"
                      className="flex-1 py-3 border border-border"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={() => setStep(3)}
                      className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 py-3"
                    >
                      Review Order <ChevronRight size={20} className="ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Review */}
              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-foreground">Review & Place Order</h2>
                  
                  <div className="bg-secondary/20 rounded-lg p-6 border border-border">
                    <h3 className="font-semibold text-foreground mb-4">Shipping To</h3>
                    <p className="text-muted-foreground">{formData.firstName} {formData.lastName}</p>
                    <p className="text-muted-foreground">{formData.address}</p>
                    <p className="text-muted-foreground">{formData.city}, {formData.state} {formData.zip}</p>
                  </div>

                  <div className="bg-secondary/20 rounded-lg p-6 border border-border">
                    <h3 className="font-semibold text-foreground mb-4">Payment Card</h3>
                    <p className="text-muted-foreground">•••• •••• •••• {formData.cardNumber.slice(-4)}</p>
                  </div>

                  <div className="flex gap-4">
                    <Button
                      onClick={() => setStep(2)}
                      variant="outline"
                      className="flex-1 py-3 border border-border"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={handlePlaceOrder}
                      disabled={processing}
                      className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 py-3"
                    >
                      {processing ? 'Processing...' : `Place Order - $${finalTotal}`}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-secondary/20 rounded-lg p-6 border border-border sticky top-24">
                <h3 className="text-lg font-bold text-foreground mb-6">Order Summary</h3>

                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 pb-4 border-b border-border">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-foreground line-clamp-1">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        <p className="text-sm font-bold text-foreground mt-1">${item.price * item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 border-t border-border pt-4">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>${total}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>${shipping}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Tax</span>
                    <span>${tax}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-foreground pt-3 border-t border-border">
                    <span>Total</span>
                    <span>${finalTotal}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
