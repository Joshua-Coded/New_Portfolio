import type { Metadata } from 'next'
import { Inter, Newsreader } from 'next/font/google'
import { Providers } from './providers'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Splash from '@/components/Splash'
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
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('ja-splash-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-splash-seen','')}catch(e){}`,
          }}
        />
        <style
          dangerouslySetInnerHTML={{
            __html: `html[data-splash-seen] #splash{display:none}#splash{animation:splash-failsafe 0s linear 6s forwards}@keyframes splash-failsafe{to{visibility:hidden;opacity:0}}.splash-grid{grid-template-columns:repeat(2,1fr)}@media(max-width:639px){.splash-choice{flex-direction:column!important;align-items:flex-start!important;gap:10px!important;padding:14px!important;position:relative;min-height:112px;justify-content:flex-end}.splash-num{display:none}.splash-choice>span:nth-child(2){flex:none!important;margin-top:auto;padding-right:4px}.splash-arrow{position:absolute;top:10px;right:10px;width:30px!important;height:30px!important;font-size:13px!important}.splash-label{font-size:21px!important}.splash-note{font-size:11.5px!important;line-height:1.35}}@media(min-width:1024px){.splash-grid{grid-template-columns:repeat(3,1fr)}}`,
          }}
        />
        <noscript>
          <style>{`#splash{display:none}`}</style>
        </noscript>
      </head>
      <body>
        <Providers>
          <Splash />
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
