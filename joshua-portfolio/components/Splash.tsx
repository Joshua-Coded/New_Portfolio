'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const KEY = 'ja-splash-seen'
const ease = [0.76, 0, 0.24, 1] as const
const rise = [0.22, 1, 0.36, 1] as const
const NAME = 'Joshua Alana'

/**
 * Intro splash: plays once per browser session.
 * Server-rendered so there is no flash of the page underneath; an inline
 * script in <head> hides it instantly for returning visitors, and a CSS
 * failsafe removes it if JavaScript never runs.
 */
export default function Splash() {
  const [show, setShow] = useState(true)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const seen = document.documentElement.hasAttribute('data-splash-seen')
    if (seen) {
      setShow(false)
      return
    }
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {}
    document.body.style.overflow = 'hidden'

    const start = performance.now()
    const total = 1900
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min((now - start) / total, 1)
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const done = setTimeout(() => setShow(false), total + 450)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(done)
    }
  }, [])

  return (
    <AnimatePresence onExitComplete={() => (document.body.style.overflow = '')}>
      {show && (
        <motion.div
          {...({ id: "splash" } as object)}
          key="splash"
          aria-hidden
          style={{ position: 'fixed', inset: 0, zIndex: 2000, pointerEvents: 'none' }}
        >
          {/* lime under-curtain trails the main one for a layered wipe */}
          <motion.div
            exit={{ y: '-100%', transition: { duration: 1, ease, delay: 0.12 } }}
            style={{ position: 'absolute', inset: 0, background: '#C6F35E' }}
          />

          <motion.div
            exit={{ y: '-100%', borderBottomLeftRadius: '50% 12vh', borderBottomRightRadius: '50% 12vh', transition: { duration: 0.95, ease } }}
            style={{
              position: 'absolute',
              inset: 0,
              background: '#053B2C',
              color: '#F6F5F0',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: 'clamp(24px, 4vw, 56px)',
              overflow: 'hidden',
              pointerEvents: 'auto',
            }}
          >
            {/* decorative rings */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, transition: { duration: 1.6, ease: rise } }}
              style={{
                position: 'absolute', right: '-18vmax', bottom: '-18vmax', width: '56vmax', height: '56vmax',
                borderRadius: '50%', border: '1px solid rgba(255,255,255,0.12)',
              }}
            />
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, transition: { duration: 1.6, ease: rise, delay: 0.15 } }}
              style={{
                position: 'absolute', right: '-6vmax', bottom: '-6vmax', width: '32vmax', height: '32vmax',
                borderRadius: '50%', border: '1px solid rgba(198,243,94,0.18)',
              }}
            />

            {/* top row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
              <motion.div
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0, transition: { duration: 0.9, ease: rise, delay: 0.1 } }}
                style={{
                  width: 48, height: 48, borderRadius: '50%', background: '#C6F35E', color: '#0B1411',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-newsreader), serif', fontStyle: 'italic', fontWeight: 600, fontSize: 24,
                }}
              >
                J
              </motion.div>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.4 } }}
                style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C6F35E' }}
              >
                Kigali · Rwanda
              </motion.span>
            </div>

            {/* name */}
            <div style={{ position: 'relative' }}>
              <h2
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-newsreader), serif',
                  fontWeight: 700,
                  fontSize: 'clamp(60px, 13vw, 200px)',
                  lineHeight: 0.95,
                  letterSpacing: '-0.05em',
                  display: 'flex',
                  flexWrap: 'wrap',
                }}
              >
                {NAME.split('').map((ch, i) => (
                  <span key={i} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: '0.08em' }}>
                    <motion.span
                      initial={{ y: '110%' }}
                      animate={{ y: '0%', transition: { duration: 0.9, ease: rise, delay: 0.25 + i * 0.045 } }}
                      style={{
                        display: 'inline-block',
                        whiteSpace: 'pre',
                        fontStyle: i > 6 ? 'italic' : 'normal',
                        fontWeight: i > 6 ? 500 : 700,
                        color: i > 6 ? '#C6F35E' : '#F6F5F0',
                      }}
                    >
                      {ch}
                    </motion.span>
                  </span>
                ))}
              </h2>
              <div style={{ overflow: 'hidden', marginTop: 16, paddingBottom: 6 }}>
                <motion.p
                  initial={{ y: '100%' }}
                  animate={{ y: '0%', transition: { duration: 0.8, ease: rise, delay: 0.9 } }}
                  style={{ margin: 0, fontSize: 'clamp(16px, 1.6vw, 22px)', color: 'rgba(246,245,240,0.75)' }}
                >
                  Building technology for impact — Data · M&amp;E · AgriTech
                </motion.p>
              </div>
            </div>

            {/* bottom row: progress */}
            <div style={{ position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 }}>
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(246,245,240,0.55)' }}>
                  IT Consultant · AGRA
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-newsreader), serif', fontStyle: 'italic', fontWeight: 500,
                    fontSize: 'clamp(40px, 6vw, 88px)', lineHeight: 0.8, color: '#C6F35E', fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {String(count).padStart(3, '0')}
                </span>
              </div>
              <div style={{ height: 2, background: 'rgba(255,255,255,0.15)', borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${count}%`, background: '#C6F35E' }} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
