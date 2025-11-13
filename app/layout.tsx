import type { Metadata } from 'next'
import { Poppins, Orbitron } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins',
})

const orbitron = Orbitron({
  weight: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-orbitron',
})

export const metadata: Metadata = {
  title: 'PlasmaWeb - Igniting Your Digital Presence',
  description: 'Modern web development and custom dashboard solutions for businesses and events',
  keywords: 'web development, custom dashboards, website design, business websites',
  authors: [{ name: 'PlasmaWeb' }],
  openGraph: {
    title: 'PlasmaWeb - Igniting Your Digital Presence',
    description: 'Modern web development and custom dashboard solutions',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${orbitron.variable}`}>
      <body>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

