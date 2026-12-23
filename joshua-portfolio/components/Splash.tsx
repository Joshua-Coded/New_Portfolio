'use client'

import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { usePathname, useRouter } from 'next/navigation'

/* eslint-disable @typescript-eslint/no-explicit-any */
// Loosely typed motion aliases: this framer-motion/React 19 type combo rejects plain HTML attributes.
const MDiv = motion.div as React.ComponentType<any>
const MButton = motion.button as React.ComponentType<any>
const MSpan = motion.span as React.ComponentType<any>
const MP = motion.p as React.ComponentType<any>
const MH2 = motion.h2 as React.ComponentType<any>

const KEY = 'ja-splash-seen'
const AUTO_MS = 5000 // how long the question waits before continuing on its own
const ease = [0.76, 0, 0.24, 1] as const
const rise = [0.22, 1, 0.36, 1] as const
const NAME = 'Joshua Alana'
const serif = 'var(--font-newsreader), serif'
const LIME = '#C6F35E'
const PAPER = '#F6F5F0'

type Choice = { label: string; note: string; anchor?: string; href?: string }
const choices: Choice[] = [
  { label: 'Projects', note: '9 live platforms across Africa', anchor: 'work' },
  { label: 'Services', note: 'How I can help your program', anchor: 'services' },
  { label: 'Impact', note: 'The numbers behind the work', anchor: 'impact' },
  { label: 'About me', note: 'Background, journey & skills', href: '/about' },
  { label: 'Experience', note: 'Case studies at AGRA', href: '/work' },
  { label: 'Hire me', note: 'Start a conversation', href: '/contact' },
]

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o: object) => void } }).__lenis
  if (lenis) lenis.scrollTo(el, { offset: -8, duration: 1.8 })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/**
 * Intro splash: plays once per browser session.
 * 1) name + counter intro  2) on the home page, asks what the visitor wants to see,
 * then wipes away and scrolls/navigates there.
 * Server-rendered (no flash); a <head> script hides it for returning visitors,
 * and a CSS failsafe removes it if JavaScript never runs.
 */
export default function Splash() {
  const router = useRouter()
  const pathname = usePathname()
  const [show, setShow] = useState(true)
  const [phase, setPhase] = useState<'intro' | 'ask'>('intro')
  const [count, setCount] = useState(0)
  const pending = useRef<string | null>(null)
  const [left, setLeft] = useState(AUTO_MS)
  const paused = useRef(false)

  // Question phase: continue to the site automatically if nothing is chosen.
  useEffect(() => {
    if (phase !== 'ask' || !show) return
    let last = performance.now()
    let remaining = AUTO_MS
    let raf = 0
    const tick = (now: number) => {
      if (!paused.current) remaining -= now - last
      last = now
      setLeft(Math.max(0, remaining))
      if (remaining > 0) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [phase, show])

  useEffect(() => {
    if (phase === 'ask' && left <= 0) setShow(false)
  }, [phase, left])

  useEffect(() => {
    if (document.documentElement.hasAttribute('data-splash-seen')) {
      setShow(false)
      return
    }
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {}
    document.body.style.overflow = 'hidden'
    document.getElementById('splash')?.style.setProperty('animation', 'none') // JS is alive: cancel the failsafe

    const start = performance.now()
    const total = 1600
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min((now - start) / total, 1)
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const next = setTimeout(() => {
      if (window.location.pathname === '/') setPhase('ask')
      else setShow(false)
    }, total + 350)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(next)
    }
  }, [])

  // Escape = just explore
  useEffect(() => {
    if (!show) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setShow(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [show])

  const choose = (c?: Choice) => {
    if (c?.href) {
      router.push(c.href)
      setTimeout(() => setShow(false), 280) // let the new page mount under the curtain
      return
    }
    if (c?.anchor) pending.current = c.anchor
    setShow(false)
  }

  const onExitComplete = () => {
    document.body.style.overflow = ''
    const id = pending.current
    pending.current = null
    if (id && pathname === '/') setTimeout(() => scrollToSection(id), 120)
  }

  return (
    <AnimatePresence onExitComplete={onExitComplete}>
      {show && (
        <MDiv
          {...({ id: 'splash', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Welcome' } as object)}
          key="splash"
          style={{ position: 'fixed', inset: 0, zIndex: 2000 }}
        >
          {/* lime under-curtain trails the main one for a layered wipe */}
          <MDiv
            exit={{ y: '-100%', transition: { duration: 1, ease, delay: 0.12 } }}
            style={{ position: 'absolute', inset: 0, background: LIME }}
          />

          <MDiv
            exit={{ y: '-100%', borderBottomLeftRadius: '50% 12vh', borderBottomRightRadius: '50% 12vh', transition: { duration: 0.95, ease } }}
            style={{
              position: 'absolute',
              inset: 0,
              background: '#053B2C',
              color: PAPER,
              display: 'flex',
              flexDirection: 'column',
              padding: 'clamp(20px, 4vw, 56px)',
              overflow: 'hidden',
            }}
          >
            {/* decorative rings */}
            <MDiv
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: phase === 'ask' ? 1.15 : 1, opacity: 1, transition: { duration: 1.6, ease: rise } }}
              style={{ position: 'absolute', right: '-18vmax', bottom: '-18vmax', width: '56vmax', height: '56vmax', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.12)', pointerEvents: 'none' }}
            />
            <MDiv
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: phase === 'ask' ? 1.25 : 1, opacity: 1, transition: { duration: 1.6, ease: rise, delay: 0.15 } }}
              style={{ position: 'absolute', right: '-6vmax', bottom: '-6vmax', width: '32vmax', height: '32vmax', borderRadius: '50%', border: '1px solid rgba(198,243,94,0.18)', pointerEvents: 'none' }}
            />

            {/* top row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', flexShrink: 0 }}>
              <MDiv
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0, transition: { duration: 0.9, ease: rise, delay: 0.1 } }}
                style={{ width: 48, height: 48, borderRadius: '50%', background: LIME, color: '#0B1411', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 24 }}
              >
                J
              </MDiv>
              {phase === 'ask' ? (
                <MButton
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  onClick={() => choose()}
                  style={{ background: 'none', border: '1px solid rgba(246,245,240,0.3)', color: PAPER, borderRadius: 999, padding: '10px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}
                >
                  Skip →
                </MButton>
              ) : (
                <MSpan
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { delay: 0.4 } }}
                  style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: LIME }}
                >
                  Kigali · Rwanda
                </MSpan>
              )}
            </div>

            {/* centre stage */}
            <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: 0 }}>
              <AnimatePresence mode="wait">
                {phase === 'intro' ? (
                  <MDiv key="intro" exit={{ y: -80, opacity: 0, transition: { duration: 0.55, ease } }}>
                    <h2 style={{ margin: 0, fontFamily: serif, fontWeight: 700, fontSize: 'clamp(60px, 13vw, 200px)', lineHeight: 0.95, letterSpacing: '-0.05em', display: 'flex', flexWrap: 'wrap' }}>
                      {NAME.split('').map((ch, i) => (
                        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: '0.08em' }}>
                          <MSpan
                            initial={{ y: '110%' }}
                            animate={{ y: '0%', transition: { duration: 0.9, ease: rise, delay: 0.25 + i * 0.045 } }}
                            style={{ display: 'inline-block', whiteSpace: 'pre', fontStyle: i > 6 ? 'italic' : 'normal', fontWeight: i > 6 ? 500 : 700, color: i > 6 ? LIME : PAPER }}
                          >
                            {ch}
                          </MSpan>
                        </span>
                      ))}
                    </h2>
                    <div style={{ overflow: 'hidden', marginTop: 16, paddingBottom: 6 }}>
                      <MP
                        initial={{ y: '100%' }}
                        animate={{ y: '0%', transition: { duration: 0.8, ease: rise, delay: 0.9 } }}
                        style={{ margin: 0, fontSize: 'clamp(16px, 1.6vw, 22px)', color: 'rgba(246,245,240,0.75)' }}
                      >
                        Building technology for impact — Data · M&amp;E · AgriTech · R&amp;D
                      </MP>
                    </div>
                  </MDiv>
                ) : (
                  <MDiv key="ask" style={{ width: '100%', maxWidth: 1180, margin: '0 auto', overflowY: 'auto', maxHeight: '100%', padding: '8px 0' }}>
                    <MP
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: rise } }}
                      style={{ margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: LIME }}
                    >
                      Welcome — Murakaza neza
                    </MP>
                    <div style={{ overflow: 'hidden', paddingBottom: '0.1em' }}>
                      <MH2
                        initial={{ y: '105%' }}
                        animate={{ y: '0%', transition: { duration: 0.85, ease: rise, delay: 0.05 } }}
                        style={{ margin: '14px 0 0', fontFamily: serif, fontWeight: 700, fontSize: 'clamp(40px, 6.4vw, 96px)', lineHeight: 0.98, letterSpacing: '-0.045em' }}
                      >
                        What would you <span style={{ fontStyle: 'italic', fontWeight: 500, color: LIME }}>like to see?</span>
                      </MH2>
                    </div>

                    <div
                      className="splash-grid"
                      onPointerEnter={(e: React.PointerEvent) => { if (e.pointerType === 'mouse') paused.current = true }}
                      onPointerLeave={() => { paused.current = false }}
                      style={{ display: 'grid', gap: 12, marginTop: 'clamp(24px, 4vh, 48px)' }}
                    >
                      {choices.map((c, i) => (
                        <MButton
                          key={c.label}
                          onClick={() => choose(c)}
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: rise, delay: 0.25 + i * 0.06 } }}
                          whileHover={{ y: -4 }}
                          whileTap={{ scale: 0.97 }}
                          className="splash-choice"
                          style={{
                            display: 'flex', alignItems: 'center', gap: 16, textAlign: 'left', cursor: 'pointer',
                            padding: 'clamp(14px, 2vh, 22px) 20px', borderRadius: 20,
                            background: i === 0 ? LIME : 'rgba(246,245,240,0.06)',
                            color: i === 0 ? '#0B1411' : PAPER,
                            border: `1px solid ${i === 0 ? LIME : 'rgba(246,245,240,0.16)'}`,
                          }}
                        >
                          <span className="splash-num" style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 15, opacity: 0.7, width: 22 }}>0{i + 1}</span>
                          <span style={{ flex: 1, minWidth: 0 }}>
                            <span className="splash-label" style={{ display: 'block', fontFamily: serif, fontWeight: 600, fontSize: 'clamp(22px, 2.2vw, 30px)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>{c.label}</span>
                            <span className="splash-note" style={{ display: 'block', fontSize: 13, marginTop: 4, opacity: 0.7 }}>{c.note}</span>
                          </span>
                          <span className="splash-arrow" style={{ width: 38, height: 38, flexShrink: 0, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: i === 0 ? '#0B1411' : 'transparent', color: i === 0 ? LIME : PAPER, border: i === 0 ? 'none' : '1px solid rgba(246,245,240,0.3)', fontSize: 16 }}>
                            {c.anchor ? '↓' : '↗'}
                          </span>
                        </MButton>
                      ))}
                    </div>
                  </MDiv>
                )}
              </AnimatePresence>
            </div>

            {/* bottom row */}
            <div style={{ position: 'relative', flexShrink: 0, paddingTop: 16 }}>
              {phase === 'intro' ? (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(246,245,240,0.55)' }}>IT Consultant · AGRA</span>
                    <span style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(40px, 6vw, 88px)', lineHeight: 0.8, color: LIME, fontVariantNumeric: 'tabular-nums' }}>
                      {String(count).padStart(3, '0')}
                    </span>
                  </div>
                  <div style={{ height: 2, background: 'rgba(255,255,255,0.15)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${count}%`, background: LIME }} />
                  </div>
                </>
              ) : (
                <MButton
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { delay: 0.7 } }}
                  onClick={() => choose()}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'none', border: 'none', color: PAPER, cursor: 'pointer', padding: 0, margin: '0 auto' }}
                >
                  <span style={{ position: 'relative', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="44" height="44" viewBox="0 0 44 44" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
                      <circle cx="22" cy="22" r="20" fill="none" stroke="rgba(246,245,240,0.18)" strokeWidth="2" />
                      <circle cx="22" cy="22" r="20" fill="none" stroke={LIME} strokeWidth="2" strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 20} strokeDashoffset={2 * Math.PI * 20 * (1 - left / AUTO_MS)}
                        style={{ transition: 'stroke-dashoffset 0.1s linear' }} />
                    </svg>
                    <MSpan animate={{ y: [0, 4, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ fontSize: 16, color: LIME, lineHeight: 1 }}>↓</MSpan>
                  </span>
                  <span style={{ textAlign: 'left' }}>
                    <span style={{ display: 'block', fontSize: 14, fontWeight: 600 }}>Just explore the site</span>
                    <span style={{ display: 'block', fontSize: 12, color: 'rgba(246,245,240,0.55)', fontVariantNumeric: 'tabular-nums' }}>
                      Continuing in {Math.ceil(left / 1000)}s
                    </span>
                  </span>
                </MButton>
              )}
            </div>
          </MDiv>
        </MDiv>
      )}
    </AnimatePresence>
  )
}
