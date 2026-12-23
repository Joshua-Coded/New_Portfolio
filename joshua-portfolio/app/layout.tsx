import type { Metadata } from 'next'
import { Inter, Newsreader } from 'next/font/google'
import { Providers } from './providers'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ScrollProgress, SmoothScroll } from '@/components/motion'
import 'lenis/dist/lenis.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  display: 'swap',
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'Joshua Alana | IT Consultant & M&E Specialist',
  description: 'Technology Consultant specialising in data systems, M&E frameworks, and agricultural technology for development programmes across Africa.',
  keywords: ['IT Consultant', 'M&E', 'Agricultural Technology', 'Africa', 'Data Systems', 'Software Engineer'],
  openGraph: {
    title: 'Joshua Alana | IT Consultant & M&E Specialist',
    description: 'Technology Consultant driving agricultural transformation and development impact across Africa.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`}>
      <body>
        <Providers>
          <SmoothScroll />
          <ScrollProgress />
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
