import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from '@/lib/cart-context'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ['400', '500', '600', '700'] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Voltix Tech - Premium Gadgets & Innovations',
  description: 'Discover cutting-edge technology and premium gadgets. Shop the latest innovations with Voltix Tech.',
  // REMOVED: generator: 'v0.app' 
  openGraph: {
    title: 'Voltix Tech - Premium Gadgets & Innovations',
    description: 'Discover cutting-edge technology and premium gadgets. Shop the latest innovations with Voltix Tech.',
    url: 'https://voltix-tech.com',
    type: 'website',
  },
  // CLEANED: Removed v0 icon paths. Next.js will now look for your own files.
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0f0f12',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" data-scroll-behavior="smooth">
      <body className={`${spaceGrotesk.className} antialiased bg-background text-foreground`}>
        <CartProvider>
          {children}
        </CartProvider>
        <Analytics />
      </body>
    </html>
  )
}