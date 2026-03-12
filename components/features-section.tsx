import { Zap, Shield, Truck, RotateCcw } from 'lucide-react'

export function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      desc: 'Same-day shipping on most orders'
    },
    {
      icon: Shield,
      title: 'Secure',
      desc: '100% secure payment processing'
    },
    {
      icon: Truck,
      title: 'Free Shipping',
      desc: 'Free shipping on orders over $50'
    },
    {
      icon: RotateCcw,
      title: '30-Day Returns',
      desc: 'Easy returns within 30 days'
    },
  ]

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => (
            <div key={idx} className="glass p-6 rounded-xl border border-primary/20 text-center">
              <item.icon className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
