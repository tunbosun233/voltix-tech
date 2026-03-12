'use client'

import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Mail, Phone, MapPin, CheckCircle } from 'lucide-react'
import { useState } from 'react'
import { validateContactForm, sanitizeInput, ContactFormData, ValidationErrors } from '@/lib/validation'

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
    honeypot: '',
  })
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: sanitizeInput(value),
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    const validationErrors = validateContactForm(formData)
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setIsSubmitting(true)
    
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000))
      setIsSuccess(true)
      setFormData({ name: '', email: '', phone: '', message: '', honeypot: '' })
      
      setTimeout(() => {
        setIsSuccess(false)
      }, 5000)
    } catch (error) {
      setErrors({ form: 'Failed to submit form. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <section className="border-b border-border py-12 bg-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Contact Us</h1>
          <p className="text-muted-foreground">We'd love to hear from you. Get in touch with our team.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
            {/* Contact Info */}
            {[
              { icon: Mail, title: 'Email', text: 'support@voltix.tech', href: 'mailto:support@voltix.tech' },
              { icon: Phone, title: 'Phone', text: '+1 (555) 123-4567', href: 'tel:+15551234567' },
              { icon: MapPin, title: 'Office', text: 'San Francisco, CA', href: '#' },
            ].map((item, idx) => (
              <a key={idx} href={item.href} className="group">
                <div className="glass p-8 rounded-xl border border-primary/20 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full">
                  <item.icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground group-hover:text-primary transition-all duration-300">{item.text}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">Send us a Message</h2>
              
              {isSuccess ? (
                <div className="glass p-8 rounded-xl border border-green-500/50 bg-green-500/10 flex flex-col items-center justify-center text-center h-96">
                  <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                  <h3 className="text-2xl font-bold text-foreground mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground">Thank you for contacting us. We'll get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {errors.form && (
                    <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/50 text-destructive">
                      {errors.form}
                    </div>
                  )}

                  <div>
                    <label className="block text-foreground font-semibold mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-foreground font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-foreground font-semibold mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                      placeholder="(555) 123-4567"
                    />
                    {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-foreground font-semibold mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300 resize-none"
                      placeholder="Tell us how we can help..."
                    />
                    {errors.message && <p className="text-sm text-destructive mt-1">{errors.message}</p>}
                  </div>

                  {/* Honeypot field (hidden from users) */}
                  <input
                    type="text"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={handleChange}
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 h-auto"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Benefits */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">Why Contact Us?</h2>
              
              <div className="space-y-6">
                {[
                  { title: 'Technical Support', desc: 'Get expert help with product setup and troubleshooting.' },
                  { title: 'Sales Inquiries', desc: 'Ask about bulk orders, partnerships, and special pricing.' },
                  { title: 'Feedback', desc: 'Share your ideas to help us improve our products and service.' },
                  { title: 'Account Issues', desc: 'Resolve account and order-related questions quickly.' },
                ].map((item, idx) => (
                  <div key={idx} className="glass p-6 rounded-lg border border-primary/20">
                    <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 glass p-8 rounded-xl border border-accent/30 bg-accent/5">
                <p className="text-foreground text-lg leading-relaxed">
                  <strong>Response Time:</strong> We aim to respond to all inquiries within 24 business hours. For urgent issues, please call us directly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
