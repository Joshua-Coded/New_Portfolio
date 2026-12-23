'use client'

import { useEffect, useState } from 'react'
import { Box, Flex, HStack, Link as ChakraLink, Container, Button, Text, Icon } from '@chakra-ui/react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { FaArrowRight, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Ordered the way a visitor decides: who → what you offer → proof → track record.
const navLinks = [
  { href: '/about', label: 'About', note: 'Who I am' },
  { href: '/expertise', label: 'Services', note: 'What I offer' },
  { href: '/projects', label: 'Projects', note: '9 live platforms' },
  { href: '/work', label: 'Experience', note: 'Track record' },
]

const socials = [
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/joshua-a-5760b3196/', label: 'LinkedIn' },
  { icon: FaGithub, href: 'https://github.com/Joshua-Coded', label: 'GitHub' },
  { icon: FaEnvelope, href: 'mailto:opportunityjobs290@gmail.com', label: 'Email' },
]

const ease = [0.76, 0, 0.24, 1] as const

/** Two-line burger that morphs into an X. */
function Burger({ open, onClick }: { open: boolean; onClick: () => void }) {
  const line = { position: 'absolute' as const, left: 12, width: 20, height: 2, borderRadius: 2, background: 'currentColor' }
  return (
    <Box
      as="button"
      onClick={onClick}
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
      position="relative"
      w="44px"
      h="44px"
      rounded="full"
      bg={open ? 'brand.accent' : 'brand.ink'}
      color={open ? 'brand.ink' : 'brand.paper'}
      transition="background 0.3s, color 0.3s, transform 0.2s"
      _active={{ transform: 'scale(0.92)' }}
      display={{ base: 'block', md: 'none' }}
      zIndex={2}
      sx={{ WebkitTapHighlightColor: 'transparent' }}
    >
      <motion.span initial={false} style={line} animate={open ? { top: 21, rotate: 45 } : { top: 17, rotate: 0 }} transition={{ duration: 0.35, ease }} />
      <motion.span
        initial={false}
        style={line}
        animate={open ? { top: 21, rotate: -45, width: 20 } : { top: 25, rotate: 0, width: 13 }}
        transition={{ duration: 0.35, ease }}
      />
    </Box>
  )
}

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  // Hide on scroll down, reveal on scroll up.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 12)
    if (!open) setHidden(y > prev && y > 140)
  })

  // Close on navigation; lock page scroll while open; Escape closes.
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <motion.nav
        initial={false}
        animate={{ y: hidden && !open ? '-110%' : '0%' }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1001 }}
      >
        <Box
          bg={open ? 'transparent' : scrolled ? 'rgba(246,245,240,0.88)' : 'rgba(246,245,240,0.6)'}
          backdropFilter={open ? 'none' : 'saturate(180%) blur(20px)'}
          borderBottom="1px solid"
          borderColor={open || !scrolled ? 'transparent' : 'brand.border'}
          boxShadow={scrolled && !open ? '0 8px 30px -18px rgba(11,20,17,0.35)' : 'none'}
          transition="background 0.3s, box-shadow 0.3s, border-color 0.3s"
        >
          <Container maxW="container.xl">
            <Flex h={{ base: '68px', md: 16 }} alignItems="center" justifyContent="space-between">
              <ChakraLink as={Link} href="/" display="flex" alignItems="center" gap={2} _hover={{ textDecoration: 'none' }} position="relative" zIndex={2}>
                <Flex w={8} h={8} rounded="full" bg={open ? 'brand.accent' : 'brand.ink'} color={open ? 'brand.ink' : 'brand.accent'}
                  align="center" justify="center" fontFamily="heading" fontStyle="italic" fontWeight="600" fontSize="md" transition="all 0.3s">
                  J
                </Flex>
                <Text fontWeight="700" fontSize="md" color={open ? 'brand.paper' : 'brand.ink'} letterSpacing="-0.02em" transition="color 0.3s">
                  Joshua Alana
                </Text>
              </ChakraLink>

              <HStack spacing={1} display={{ base: 'none', md: 'flex' }}>
                {navLinks.map((link, i) => {
                  const active = pathname === link.href
                  return (
                    <ChakraLink key={link.href} as={Link} href={link.href} px={4} py={1.5} rounded="full" fontSize="sm"
                      fontWeight={active ? '600' : '500'} color={active ? 'brand.paper' : 'gray.700'} bg={active ? 'brand.ink' : 'transparent'}
                      _hover={{ textDecoration: 'none', bg: active ? 'brand.ink' : 'blackAlpha.50' }} transition="all 0.15s">
                      <Text as="sup" fontFamily="heading" fontStyle="italic" fontSize="10px" mr={1} color={active ? 'brand.accent' : 'brand.primary'}>
                        0{i + 1}
                      </Text>
                      {link.label}
                    </ChakraLink>
                  )
                })}
              </HStack>

              <Button as={Link} href="/contact" display={{ base: 'none', md: 'inline-flex' }} size="sm" bg="brand.accent" color="brand.ink"
                fontWeight="700" px={5} h="38px" fontSize="sm" rounded="full" _hover={{ bg: 'brand.ink', color: 'brand.accent' }} transition="all 0.15s">
                Let&apos;s talk
              </Button>

              <Burger open={open} onClick={() => setOpen((o) => !o)} />
            </Flex>
          </Container>
        </Box>
      </motion.nav>

      {/* ── Full-screen mobile menu ─────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ clipPath: 'circle(0px at calc(100% - 38px) 34px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 38px) 34px)' }}
            exit={{ clipPath: 'circle(0px at calc(100% - 38px) 34px)', transition: { duration: 0.5, ease, delay: 0.15 } }}
            transition={{ duration: 0.7, ease }}
            style={{ position: 'fixed', inset: 0, zIndex: 1000 }}
          >
            <Flex direction="column" h="100%" bg="brand.forest" color="brand.paper" pt="96px" pb={8} px={6} overflowY="auto" position="relative">
              {/* decorative rings */}
              <Box position="absolute" right="-120px" bottom="-120px" w="360px" h="360px" rounded="full" border="1px solid" borderColor="whiteAlpha.200" pointerEvents="none" />
              <Box position="absolute" right="-40px" bottom="-40px" w="200px" h="200px" rounded="full" border="1px solid" borderColor="whiteAlpha.100" pointerEvents="none" />

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.3 } }} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
                <Text fontSize="xs" fontWeight="700" letterSpacing="0.2em" textTransform="uppercase" color="brand.accent" mb={4}>Menu</Text>
              </motion.div>

              <Box as="ul" listStyleType="none" borderTop="1px solid" borderColor="whiteAlpha.200">
                {[...navLinks, { href: '/contact', label: 'Contact', note: "Let's talk" }].map((link, i) => {
                  const active = pathname === link.href
                  return (
                    <Box as="li" key={link.href} overflow="hidden" borderBottom="1px solid" borderColor="whiteAlpha.200">
                      <motion.div
                        initial={{ y: '110%' }}
                        animate={{ y: '0%', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.25 + i * 0.07 } }}
                        exit={{ y: '-110%', transition: { duration: 0.3, ease, delay: i * 0.03 } }}
                      >
                        <Flex as={Link} href={link.href} onClick={() => setOpen(false)} align="center" gap={4} py={4} role="group"
                          sx={{ WebkitTapHighlightColor: 'transparent' }}>
                          <Text fontFamily="heading" fontStyle="italic" fontSize="sm" color="brand.accent" w="24px">0{i + 1}</Text>
                          <Box flex={1}>
                            <Text fontFamily="heading" fontSize="40px" fontWeight="600" letterSpacing="-0.03em" lineHeight="1.05"
                              color={active ? 'brand.accent' : 'brand.paper'} transition="transform 0.3s" _groupActive={{ transform: 'translateX(8px)' }}>
                              {link.label}
                            </Text>
                            <Text fontSize="xs" color="whiteAlpha.600" mt={1}>{link.note}</Text>
                          </Box>
                          <Flex w={10} h={10} rounded="full" border="1px solid" borderColor={active ? 'brand.accent' : 'whiteAlpha.300'}
                            bg={active ? 'brand.accent' : 'transparent'} color={active ? 'brand.ink' : 'brand.paper'} align="center" justify="center">
                            <Icon as={FaArrowRight} boxSize="12px" transform="rotate(-45deg)" />
                          </Flex>
                        </Flex>
                      </motion.div>
                    </Box>
                  )
                })}
              </Box>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.65, duration: 0.5 } }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                style={{ marginTop: 'auto', paddingTop: 32, position: 'relative' }}
              >
                <Flex align="center" gap={2} mb={3}>
                  <Box w={2} h={2} rounded="full" bg="brand.accent" sx={{ animation: 'pulse 2s infinite' }} />
                  <Text fontSize="sm" color="brand.accent" fontWeight="600">Available for engagements</Text>
                </Flex>
                <Text as="a" href="mailto:opportunityjobs290@gmail.com" fontFamily="heading" fontSize="xl" color="brand.paper"
                  borderBottom="1px solid" borderColor="brand.accent" pb={1}>
                  opportunityjobs290@gmail.com
                </Text>
                <Flex gap={2} mt={6}>
                  {socials.map((s) => (
                    <Flex key={s.label} as="a" href={s.href} aria-label={s.label} target={s.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer" w="44px" h="44px" rounded="full" border="1px solid" borderColor="whiteAlpha.300"
                      align="center" justify="center" _active={{ bg: 'brand.accent', color: 'brand.ink' }}>
                      <Icon as={s.icon} boxSize={4} />
                    </Flex>
                  ))}
                  <Text ml="auto" alignSelf="center" fontSize="xs" color="whiteAlpha.500">Kigali · UTC+3</Text>
                </Flex>
              </motion.div>
            </Flex>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
