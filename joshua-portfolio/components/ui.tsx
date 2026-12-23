'use client'

// Shared design-system pieces. Every page uses these so section headings,
// cards and calls-to-action look identical across the site.

import { Box, Button, Container, Heading, HStack, Text, VStack, BoxProps, Flex, Icon, SimpleGrid, Grid } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import type { IconType } from 'react-icons'
import { AnimatedCounter } from '@/components/AnimatedCounter'
import Link from 'next/link'
import { FaArrowRight } from 'react-icons/fa'
import type { ReactNode } from 'react'

/** Page backgrounds. Dark headers on top, tinted (never plain white) sections below. */
export const BG = { light: '#F5F7F6', mint: '#EAF3EE', dark: '#0B1120' }

/** Light "aurora" header: soft emerald/teal glows with a faint warm touch. */
export const heroBase = '#F3F8F5'
export const heroMesh =
  'radial-gradient(45% 65% at 88% 8%, rgba(16,185,129,0.22) 0%, transparent 70%), radial-gradient(40% 55% at 55% -10%, rgba(45,212,191,0.16) 0%, transparent 70%), radial-gradient(40% 60% at 0% 100%, rgba(251,191,36,0.10) 0%, transparent 70%)'

/** Fine dot texture that fades out toward the bottom of a header. */
export function HeroTexture() {
  return (
    <>
      <Box position="absolute" inset={0} pointerEvents="none" bgImage={heroMesh} />
      <Box
        position="absolute" inset={0} pointerEvents="none"
        bgImage="radial-gradient(rgba(4,120,87,0.13) 1px, transparent 1px)" bgSize="22px 22px"
        sx={{ maskImage: 'linear-gradient(to bottom, black 0%, transparent 85%)', WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 85%)' }}
      />
    </>
  )
}

/** Vertical rhythm for every full-width section. */
export const SECTION_PY = { base: 16, md: 20 }

/** One card style for the whole site. Spread onto a Box / MotionBox. */
export const cardStyle: BoxProps = {
  bg: 'white',
  borderWidth: '1px',
  borderColor: 'brand.border',
  rounded: '2xl',
  p: { base: 6, md: 7 },
  transition: 'all 0.25s ease',
  _hover: {
    transform: 'translateY(-4px)',
    borderColor: 'rgba(4,120,87,0.35)',
    boxShadow: '0 20px 48px rgba(17,24,39,0.08)',
  },
}

/**
 * Eyebrow + title + optional lead and action link. The only section-heading style.
 * Left-aligned headers use a two-column layout on desktop: title on the left,
 * lead + action on the right, sharing a bottom baseline, so no space is wasted.
 */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  action,
  align = 'left',
  dark = false,
  mb = { base: 10, md: 14 },
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  action?: { label: string; href: string }
  align?: 'left' | 'center'
  dark?: boolean
  mb?: BoxProps['mb']
}) {
  const eyebrowEl = (
    <Text
      fontSize="xs" fontWeight="700" letterSpacing="widest" textTransform="uppercase" mb={4}
      color={dark ? 'brand.primaryTint' : 'brand.primary'}
    >
      {eyebrow}
    </Text>
  )
  const titleEl = (
    <Heading
      as="h2" fontSize={{ base: '3xl', md: '44px' }} fontWeight="800" letterSpacing="-0.03em" lineHeight="1.1"
      color={dark ? 'white' : 'gray.900'}
    >
      {title}
    </Heading>
  )
  const actionEl = action && (
    <Flex
      as={Link} href={action.href} display="inline-flex" alignItems="center" gap={2}
      fontSize="sm" fontWeight="600" color="brand.primary"
      _hover={{ gap: 3 }} transition="gap 0.15s"
    >
      {action.label} <FaArrowRight size={11} />
    </Flex>
  )

  if (align === 'center') {
    return (
      <Box textAlign="center" mb={mb} maxW="640px" mx="auto">
        {eyebrowEl}
        {titleEl}
        {lead && <Text mt={5} fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.7" color={dark ? 'gray.400' : 'gray.600'}>{lead}</Text>}
      </Box>
    )
  }

  // Stacked: eyebrow, title, lead read top-to-bottom; the action link sits on
  // the right, aligned with the bottom of the title block.
  return (
    <Flex mb={mb} justify="space-between" align={{ base: 'flex-start', md: 'flex-end' }} direction={{ base: 'column', md: 'row' }} gap={5}>
      <Box maxW="680px">
        {eyebrowEl}
        {titleEl}
        {lead && <Text mt={4} fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.7" color={dark ? 'gray.400' : 'gray.600'}>{lead}</Text>}
      </Box>
      {action && <Box flexShrink={0} pb={1}>{actionEl}</Box>}
    </Flex>
  )
}

/** The closing call-to-action used at the bottom of every page. */
export function CtaBanner({
  title = 'Ready to work',
  highlight = 'together?',
  text = 'Open to consultancy engagements, partnerships, and advisory roles with development organisations across Africa.',
  primary = { label: 'Start a Conversation', href: '/contact' },
  secondary = { label: 'View My Work', href: '/projects' },
  bg = BG.mint,
}: {
  title?: string
  highlight?: string
  text?: string
  primary?: { label: string; href: string }
  secondary?: { label: string; href: string } | null
  bg?: string
}) {
  return (
    <Box py={SECTION_PY} bg={bg}>
      <Container maxW="container.xl">
        <Box
          bg="brand.navy" rounded="3xl" p={{ base: 10, md: 16 }}
          position="relative" overflow="hidden" textAlign="center"
        >
          <Box
            position="absolute" inset={0} pointerEvents="none"
            bgImage="radial-gradient(ellipse 60% 70% at 50% 0%, rgba(4,120,87,0.3) 0%, transparent 65%)"
          />
          <Box
            position="absolute" inset={0} pointerEvents="none" bgSize="40px 40px"
            bgImage="linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)"
          />
          <VStack spacing={6} position="relative">
            <Text
              px={4} py={1.5} rounded="full" bg="whiteAlpha.100" color="gray.300"
              fontSize="xs" fontWeight="600" letterSpacing="wide" textTransform="uppercase"
              border="1px solid rgba(255,255,255,0.08)"
            >
              Open to Engagements
            </Text>
            <Heading
              as="h2" fontSize={{ base: '3xl', md: '48px' }} fontWeight="800" color="white"
              letterSpacing="-0.03em" lineHeight="1.1" maxW="640px"
            >
              {title}{' '}
              <Box as="span" color="brand.primaryTint" fontStyle="italic">{highlight}</Box>
            </Heading>
            <Text fontSize="md" color="gray.400" maxW="460px" lineHeight="1.8">{text}</Text>
            <HStack spacing={4} flexWrap="wrap" justify="center" pt={2}>
              <Button
                as={Link} href={primary.href} size="lg" bg="brand.primary" color="white"
                px={8} h="52px" fontSize="sm" fontWeight="700" rightIcon={<FaArrowRight size={12} />}
                _hover={{ bg: 'brand.primaryLight', transform: 'translateY(-2px)', boxShadow: '0 12px 32px rgba(4,120,87,0.45)' }}
                transition="all 0.2s"
              >
                {primary.label}
              </Button>
              {secondary && (
                <Button
                  as={Link} href={secondary.href} size="lg" variant="outline"
                  borderColor="whiteAlpha.300" color="gray.200" px={8} h="52px" fontSize="sm"
                  _hover={{ borderColor: 'whiteAlpha.500', color: 'white', bg: 'whiteAlpha.100' }}
                  transition="all 0.2s"
                >
                  {secondary.label}
                </Button>
              )}
            </HStack>
          </VStack>
        </Box>
      </Container>
    </Box>
  )
}

// ── More shared pieces ───────────────────────────────────────────────


const MotionDiv = motion(Box)

/** Gentle slide-up on scroll. Content is always visible (never starts hidden). */
export function Reveal({ children, delay = 0, ...rest }: BoxProps & { delay?: number }) {
  return (
    <MotionDiv
      initial={{ y: 18 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] } as never}
      {...rest}
    >
      {children}
    </MotionDiv>
  )
}

/** Header for every inner page: eyebrow, big title, lead, optional right-hand slot. */
export function PageHero({
  eyebrow, title, highlight, lead, aside,
}: {
  eyebrow: string; title: string; highlight?: string; lead: ReactNode; aside?: ReactNode
}) {
  return (
    <Box position="relative" bg={heroBase} pt={{ base: 32, md: 44 }} pb={{ base: 16, md: 24 }} overflow="hidden" borderBottom="1px solid" borderColor="brand.border">
      <HeroTexture />
      {/* Signature ripple rings, echoing the home page portrait */}
      {[360, 520, 680].map((d, i) => (
        <Box
          key={d} position="absolute" top="55%" right="6%" w={`${d}px`} h={`${d}px`}
          transform="translate(50%, -50%)" rounded="full" pointerEvents="none"
          border="1px solid" borderColor={`rgba(4,120,87,${0.18 - i * 0.05})`}
          display={{ base: 'none', lg: 'block' }}
        />
      ))}
      <Container maxW="container.xl" position="relative">
        <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align={{ base: 'flex-start', md: 'flex-end' }} gap={8}>
          <Box maxW="760px">
            <Text fontSize="xs" fontWeight="700" color="brand.primary" letterSpacing="widest" textTransform="uppercase" mb={5}>
              {eyebrow}
            </Text>
            <Heading as="h1" fontSize={{ base: '48px', md: '76px' }} fontWeight="800" color="gray.900" letterSpacing="-0.04em" lineHeight="1">
              {title}
              {highlight && <>{' '}<Box as="span" color="brand.primary" fontStyle="italic">{highlight}</Box></>}
            </Heading>
            <Text mt={7} fontSize={{ base: 'lg', md: 'xl' }} color="gray.600" lineHeight="1.7" maxW="620px">
              {lead}
            </Text>
          </Box>
          {aside}
        </Flex>
      </Container>
    </Box>
  )
}

/** Square emerald icon tile used in every card. */
export function IconTile({ icon, dark = false }: { icon: IconType; dark?: boolean }) {
  return (
    <Flex
      w="44px" h="44px" rounded="xl" align="center" justify="center" flexShrink={0}
      bg={dark ? 'rgba(52,211,153,0.12)' : '#ECFDF5'}
    >
      <Icon as={icon} boxSize="18px" color={dark ? 'brand.accent' : 'brand.primary'} />
    </Flex>
  )
}

/** Small skill / technology pill. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <Text as="span" display="inline-block" px={3} py={1} rounded="full" bg="gray.100" color="gray.700" fontSize="xs" fontWeight="500">
      {children}
    </Text>
  )
}

/** Row of headline numbers separated by hairlines. */
export function StatsStrip({ stats, bg = BG.light, dark = false }: { stats: { to: number; suffix?: string; label: string }[]; bg?: string; dark?: boolean }) {
  const line = dark ? 'whiteAlpha.200' : 'brand.border'
  return (
    <Box bg={dark ? BG.dark : bg} borderTop="1px solid" borderBottom="1px solid" borderColor={line}>
      <Container maxW="container.xl">
        <SimpleGrid columns={{ base: 2, md: stats.length }}>
          {stats.map((s, i) => (
            <Box
              key={s.label} py={{ base: 8, md: 12 }} px={{ base: 2, md: 8 }} textAlign="center"
              borderStyle="solid"
              borderColor={line}
              borderLeftWidth={{ base: i % 2 ? '1px' : 0, md: i ? '1px' : 0 }}
              borderTopWidth={{ base: i > 1 ? '1px' : 0, md: 0 }}
              borderRightWidth={0}
              borderBottomWidth={0}
            >
              <Text fontFamily="heading" fontSize={{ base: '4xl', md: '56px' }} fontWeight="600" color={dark ? 'white' : 'gray.900'} letterSpacing="-0.03em" lineHeight="1">
                <AnimatedCounter to={s.to} suffix={s.suffix ?? ''} />
              </Text>
              <Text mt={3} fontSize="sm" color={dark ? 'gray.400' : 'gray.500'} fontWeight="500">{s.label}</Text>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  )
}
