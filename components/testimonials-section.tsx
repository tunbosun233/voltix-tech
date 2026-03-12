import { Star } from 'lucide-react'

export function TestimonialsSection() {
  const testimonials = [
    {
      author: 'Alex Chen',
      role: 'Tech Enthusiast',
      text: 'Voltix Tech products are exceptional quality. The customer service is outstanding!',
      rating: 5,
    },
    {
      author: 'Jordan Smith',
      role: 'Content Creator',
      text: 'Best tech retailer I\'ve shopped from. Fast shipping and great prices.',
      rating: 5,
    },
    {
      author: 'Sam Patel',
      role: 'Photographer',
      text: 'Outstanding selection and customer support. Highly recommended!',
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-foreground mb-4">What Our Customers Say</h2>
        <p className="text-center text-muted-foreground mb-12">
          Join thousands of satisfied customers worldwide
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="glass p-8 rounded-xl border border-primary/20">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground mb-6 leading-relaxed">{testimonial.text}</p>
              <div>
                <p className="font-semibold text-foreground">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
