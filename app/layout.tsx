import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import MobileNav from '@/components/MobileNav'

export const metadata: Metadata = {
  title: 'Next Shop Ltd - Uganda\'s Premier Online Marketplace',
  description: 'Shop the best deals on electronics, fashion, home & garden, and more. Fast delivery across Uganda.',
  keywords: 'online shopping Uganda, e-commerce Kampala, buy electronics Uganda, fashion Uganda',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Header />
        <main className="min-h-screen pb-20 md:pb-0">
          {children}
        </main>
        <MobileNav />
      </body>
    </html>
  )
}
