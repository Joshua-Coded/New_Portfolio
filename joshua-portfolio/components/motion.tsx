'use client'

/**
 * Scroll-driven motion system.
 * Everything here is scroll-LINKED (tied to position) rather than trigger-based,
 * so content is always visible in its resting state, and all effects switch off
 * for users who prefer reduced motion.
 */

import React, { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Box, Flex, Text, type BoxProps } from '@chakra-ui/react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'framer-motion'
import Lenis from 'lenis'
import { usePathname } from 'next/navigation'

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

/* ── Smooth (inertia) scrolling ─────────────────────────────────── */
export function SmoothScroll() {
  const pathname = usePathname()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, easing: (t) => 1 - Math.pow(1 - t, 4) })
    lenisRef.current = lenis
    ;(window as unknown as { __lenis?: Lenis }).__lenis = lenis
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    // Stop smoothing while the body is locked (mobile menu open).
    const obs = new MutationObserver(() => {
      if (document.body.style.overflow === 'hidden') lenis.stop()
      else lenis.start()
    })
    obs.observe(document.body, { attributes: true, attributeFilter: ['style'] })

    return () => {
      cancelAnimationFrame(raf)
      obs.disconnect()
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // New page → start at the top instantly.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true })
  }, [pathname])

  return null
}

/* ── Reading progress bar ───────────────────────────────────────── */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden
      style={{
        scaleX,
        transformOrigin: '0% 50%',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: '#C6F35E',
        zIndex: 1100,
      }}
    />
  )
}

/* ── Parallax ───────────────────────────────────────────────────── */
/** Moves its children vertically as the element passes through the viewport. */
export function Parallax({ children, offset = 60, ...rest }: BoxProps & { offset?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref as React.RefObject<HTMLElement>, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [offset, -offset])
  return (
    <Box ref={ref} {...rest}>
      <motion.div style={{ y, height: '100%' }}>{children}</motion.div>
    </Box>
  )
}

/** Background image that drifts and settles inside its frame while scrolling. */
export function ParallaxImage({ src, pos = 'center', alt }: { src: string; pos?: string; alt?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref as React.RefObject<HTMLElement>, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%'])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [1.18, 1.1, 1.18])
  return (
    <Box ref={ref} position="absolute" inset={0} overflow="hidden" role={alt ? 'img' : undefined} aria-label={alt}>
      <motion.div
        style={{
          y,
          scale,
          position: 'absolute',
          inset: 0,
          backgroundImage: `url('${src}')`,
          backgroundSize: 'cover',
          backgroundPosition: pos,
        }}
      />
    </Box>
  )
}

/* ── Velocity marquee ───────────────────────────────────────────── */
function wrap(min: number, max: number, v: number) {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

/** Infinite band that speeds up with scroll velocity and flips direction with scroll direction. */
export function VelocityMarquee({ children, baseVelocity = -2 }: { children: ReactNode; baseVelocity?: number }) {
  const reduce = useReducedMotion()
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 })
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false })
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`)
  const dir = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reduce) return
    let move = dir.current * baseVelocity * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    move += dir.current * move * Math.abs(f)
    baseX.set(baseX.get() + move)
  })

  return (
    <motion.div style={{ x, display: 'flex', width: 'max-content' }}>
      {[0, 1, 2, 3].map((i) => (
        <Flex key={i} flexShrink={0} aria-hidden={i > 0}>
          {children}
        </Flex>
      ))}
    </motion.div>
  )
}

/* ── Scroll-lit text ────────────────────────────────────────────── */
function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return (
    <span style={{ position: 'relative', marginRight: '0.25em', display: 'inline-block' }}>
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  )
}

/** Paragraph whose words light up one by one as it scrolls into the reading zone. */
export function ScrollText({ text, ...rest }: BoxProps & { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref as React.RefObject<HTMLElement>, offset: ['start 0.9', 'start 0.3'] })
  const words = text.split(' ')
  if (reduce) return <Text {...rest}>{text}</Text>
  return (
    <Text ref={ref} {...rest} aria-label={text}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </Text>
  )
}

/* ── Pinned horizontal gallery ──────────────────────────────────── */
/** Pins a section and converts vertical scroll into horizontal travel across its track. */
export function HorizontalScroll({ children, header }: { children: ReactNode; header?: ReactNode }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  useIsoLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current
      if (!track) return
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (trackRef.current) ro.observe(trackRef.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({ target: sectionRef as React.RefObject<HTMLElement>, offset: ['start start', 'end end'] })
  const raw = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const x = useSpring(raw, { stiffness: 120, damping: 28, mass: 0.4 })
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <Box ref={sectionRef} position="relative" style={{ height: `calc(100vh + ${distance}px)` }}>
      <Flex position="sticky" top={0} h="100vh" direction="column" justify="center" overflow="hidden">
        {header}
        <motion.div ref={trackRef} style={{ x, display: 'flex', width: 'max-content' }}>
          {children}
        </motion.div>
        <Box mx="auto" mt={10} w="min(1200px, 85vw)" h="2px" bg="blackAlpha.100" rounded="full" overflow="hidden">
          <motion.div style={{ width: bar, height: '100%', background: '#047857' }} />
        </Box>
      </Flex>
    </Box>
  )
}

/* ── Scroll-away hero ───────────────────────────────────────────── */
/** Content eases up and softens as the page scrolls past it. */
export function ScrollAway({ children, distance = 120, ...rest }: BoxProps & { distance?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref as React.RefObject<HTMLElement>, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -distance])
  const opacity = useTransform(scrollYProgress, [0, 0.9], reduce ? [1, 1] : [1, 0.35])
  return (
    <Box ref={ref} {...rest}>
      <motion.div style={{ y, opacity }}>{children}</motion.div>
    </Box>
  )
}

/** Slides content horizontally as it scrolls into view (e.g. the footer wordmark). */
export function SlideIn({ children, from = '-12%', ...rest }: BoxProps & { from?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref as React.RefObject<HTMLElement>, offset: ['start end', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : [from, '0%'])
  return (
    <Box ref={ref} {...rest}>
      <motion.div style={{ x }}>{children}</motion.div>
    </Box>
  )
}
