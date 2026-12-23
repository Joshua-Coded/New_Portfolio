'use client'

// Shared design system — "editorial × data".
// Warm paper, deep forest, ink text, one lime accent. Oversized serif type,
// numbered chapters, marquees and bento grids. Every page is built from these.

import {
  Box,
  BoxProps,
  Button,
  Container,
  Flex,
  Grid,
  Heading,
  SimpleGrid,
  Icon,
  Text,
} from '@chakra-ui/react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import type { ReactNode } from 'react'
import type { IconType } from 'react-icons'
import { FaArrowRight } from 'react-icons/fa'
import { VelocityMarquee } from './motion'

export const C = {
  paper: '#F6F5F0',
  mint: '#E6F0EA',
  forest: '#053B2C',
  ink: '#0B1411',
  lime: '#C6F35E',
  emerald: '#047857',
  border: '#E2E0D8',
}

export const SECTION_PY = { base: 20, md: 28 }

/** One card style for the whole site. */
export const cardStyle: BoxProps = {
  bg: 'white',
  borderWidth: '1px',
  borderColor: 'brand.border',
  rounded: '3xl',
  p: { base: 7, md: 8 },
  transition: 'all 0.3s ease',
  _hover: { transform: 'translateY(-4px)', boxShadow: '0 24px 60px rgba(11,20,17,0.08)' },
}

const MotionDiv = motion(Box)

/** Gentle slide-up on scroll. Content is never hidden. */
export function Reveal({ children, delay = 0, ...rest }: BoxProps & { delay?: number }) {
  return (
    <MotionDiv
      initial={{ y: 48, scale: 0.98 }}
      whileInView={{ y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] } as never}
      {...rest}
    >
      {children}
    </MotionDiv>
  )
}

/** "(02) — Services" chapter label. */
export function Eyebrow({ index, label, dark = false }: { index?: string; label: string; dark?: boolean }) {
  return (
    <Flex align="center" gap={3} fontSize="xs" fontWeight="700" letterSpacing="0.18em" textTransform="uppercase"
      color={dark ? 'brand.accent' : 'brand.primary'}>
      {index && <Text as="span" fontFamily="heading" fontSize="sm" letterSpacing="0" fontStyle="italic">({index})</Text>}
      {index && <Box w="28px" h="1px" bg="currentColor" opacity={0.5} />}
      <Text as="span">{label}</Text>
    </Flex>
  )
}

/** Big serif words scrolling across the page, separated by ✦. */
export function WordMarquee({
  words,
  tone = 'forest',
  size = 'lg',
}: {
  words: string[]
  tone?: 'forest' | 'lime' | 'paper'
  size?: 'md' | 'lg'
}) {
  const bg = tone === 'forest' ? C.forest : tone === 'lime' ? C.lime : C.paper
  const fg = tone === 'forest' ? C.paper : C.ink
  const star = tone === 'forest' ? C.lime : C.emerald
  const row = [...words, ...words]
  return (
    <Box bg={bg} overflow="hidden" py={size === 'lg' ? { base: 5, md: 7 } : 4}
      borderY={tone === 'paper' ? '1px solid' : 'none'} borderColor="brand.border">
      <VelocityMarquee baseVelocity={tone === 'lime' ? 1.5 : -1.5}>
        {row.map((w, i) => (
          <Flex key={i} align="center" flexShrink={0}>
            <Text fontFamily="heading" fontStyle={i % 2 ? 'italic' : 'normal'} whiteSpace="nowrap"
              fontSize={size === 'lg' ? { base: '3xl', md: '5xl' } : { base: 'xl', md: '2xl' }}
              fontWeight="600" color={fg} letterSpacing="-0.02em" px={{ base: 5, md: 8 }}>
              {w}
            </Text>
            <Text color={star} fontSize={size === 'lg' ? '2xl' : 'lg'}>✦</Text>
          </Flex>
        ))}
      </VelocityMarquee>
    </Box>
  )
}

/** Circular text that slowly rotates — a signature badge. */
export function RotatingBadge({ text, size = 132, center }: { text: string; size?: number; center?: ReactNode }) {
  const id = 'badge-circle'
  return (
    <Box position="relative" w={`${size}px`} h={`${size}px`} rounded="full" bg="brand.accent"
      boxShadow="0 16px 40px rgba(11,20,17,0.18)">
      <Box as="svg" viewBox="0 0 100 100" w="full" h="full" sx={{ animation: 'spin 18s linear infinite' }}>
        <defs>
          <path id={id} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text fontSize="8.6" fontWeight="700" letterSpacing="2.2" fill={C.ink}>
          <textPath href={`#${id}`}>{text.toUpperCase()}</textPath>
        </text>
      </Box>
      <Flex position="absolute" inset={0} align="center" justify="center" color="brand.ink" fontSize="xl">
        {center ?? '✦'}
      </Flex>
    </Box>
  )
}

/** Header for every inner page: chapter label, giant title, lead, word band. */
export function PageHero({
  index, eyebrow, title, highlight, lead, aside, words, visual, facts,
}: {
  index: string; eyebrow: string; title: string; highlight?: string; lead: ReactNode; aside?: ReactNode; words?: string[]
  visual?: ReactNode; facts?: { k: string; v: string }[]
}) {
  return (
    <>
      <Box bg="brand.paper" pt={{ base: 28, md: 36 }} pb={{ base: 14, md: 20 }} position="relative" overflow="hidden">
        {/* faint dot grid for texture */}
        <Box position="absolute" inset={0} opacity={0.5} pointerEvents="none"
          bgImage="radial-gradient(rgba(11,20,17,0.09) 1px, transparent 1px)" bgSize="22px 22px"
          sx={{ maskImage: 'linear-gradient(to bottom, black, transparent 85%)' }} />
        <Container maxW="container.xl" position="relative">
          <Grid templateColumns={{ base: '1fr', lg: visual ? '7fr 5fr' : '1fr' }} gap={{ base: 12, lg: 16 }} alignItems="center">
            <Box>
              <Eyebrow index={index} label={eyebrow} />
              <Heading as="h1" mt={8} fontSize={{ base: '56px', md: '96px', xl: visual ? '112px' : '120px' }} fontWeight="700"
                color="brand.ink" letterSpacing="-0.05em" lineHeight="0.92">
                {title}
                {highlight && <>{' '}<Box as="span" fontStyle="italic" fontWeight="500" color="brand.primary">{highlight}</Box></>}
              </Heading>
              <Text mt={{ base: 8, md: 10 }} fontSize={{ base: 'lg', md: 'xl' }} color="gray.700" lineHeight="1.65" maxW="560px">{lead}</Text>
            </Box>
            {visual && <Box position="relative" order={{ base: -1, lg: 0 }} mt={{ base: 4, lg: 0 }}>{visual}</Box>}
          </Grid>
          {(facts || aside) && (
            <Flex mt={{ base: 12, md: 16 }} borderTop="1px solid" borderColor="brand.ink"
              direction={{ base: 'column', md: 'row' }} justify="space-between" align={{ base: 'stretch', md: 'flex-end' }} gap={{ base: 6, md: 8 }}>
              {facts && (
                <SimpleGrid columns={{ base: 1, sm: facts.length }} flex={1}>
                  {facts.map((f, i) => (
                    <Box key={f.k} pt={5} pb={{ base: 3, sm: 0 }} pl={{ sm: i ? 8 : 0 }}
                      borderLeftWidth={{ sm: i ? '1px' : 0 }} borderColor="brand.border">
                      <Text fontSize="xs" fontWeight="700" letterSpacing="0.18em" textTransform="uppercase" color="gray.500">{f.k}</Text>
                      <Text mt={1} fontFamily="heading" fontSize="xl" color="brand.ink">{f.v}</Text>
                    </Box>
                  ))}
                </SimpleGrid>
              )}
              {aside && <Box pt={5}>{aside}</Box>}
            </Flex>
          )}
        </Container>
      </Box>
      {words && <WordMarquee words={words} tone="forest" size="md" />}
    </>
  )
}

/** Overlapping, slightly rotated image cards for page heroes. */
export function Collage({ images, badge }: { images: { src: string; alt: string; pos?: string }[]; badge?: ReactNode }) {
  const layout = [
    { top: '0', left: '0', w: '78%', h: '72%', rot: '-2deg', z: 1 },
    { bottom: '0', right: '0', w: '62%', h: '56%', rot: '3deg', z: 2 },
    { top: '8%', right: '0', w: '34%', h: '30%', rot: '6deg', z: 0 },
  ]
  return (
    <Box position="relative" h={{ base: '380px', md: '500px' }}>
      {images.slice(0, 3).map((img, i) => {
        const l = layout[i]
        return (
          <Box key={img.src} position="absolute" top={l.top} left={l.left} right={l.right} bottom={l.bottom}
            w={l.w} h={l.h} zIndex={l.z} rounded="2xl" overflow="hidden" bg="brand.mint"
            border="6px solid white" boxShadow="0 24px 60px -20px rgba(11,20,17,0.35)"
            transform={`rotate(${l.rot})`} transition="transform 0.4s ease"
            _hover={{ transform: 'rotate(0deg) scale(1.02)', zIndex: 5 }}
            bgImage={`url('${img.src}')`} bgSize="cover" bgPosition={img.pos || 'center top'} role="img" aria-label={img.alt} />
        )
      })}
      {badge && <Box position="absolute" left={{ base: '-8px', md: '-40px' }} bottom={{ base: '-16px', md: '-24px' }} zIndex={6}>{badge}</Box>}
    </Box>
  )
}

/** Section heading: chapter label, big title, optional lead and action link. */
export function SectionHeader({
  index, eyebrow, title, lead, action, dark = false, align = 'left', mb = { base: 12, md: 16 },
}: {
  index?: string
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  action?: { label: string; href: string }
  dark?: boolean
  align?: 'left' | 'center'
  mb?: BoxProps['mb']
}) {
  const centered = align === 'center'
  return (
    <Flex mb={mb} direction={{ base: 'column', md: centered ? 'column' : 'row' }} justify="space-between"
      align={centered ? 'center' : { base: 'flex-start', md: 'flex-end' }} textAlign={centered ? 'center' : 'left'} gap={6}>
      <Box maxW="760px">
        <Flex justify={centered ? 'center' : 'flex-start'}><Eyebrow index={index} label={eyebrow} dark={dark} /></Flex>
        <Heading as="h2" mt={5} fontSize={{ base: '40px', md: '64px' }} fontWeight="700" letterSpacing="-0.04em" lineHeight="1"
          color={dark ? 'brand.paper' : 'brand.ink'}>
          {title}
        </Heading>
        {lead && (
          <Text mt={6} fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.7" maxW="580px" mx={centered ? 'auto' : undefined}
            color={dark ? 'whiteAlpha.700' : 'gray.600'}>
            {lead}
          </Text>
        )}
      </Box>
      {action && <ArrowLink href={action.href} dark={dark}>{action.label}</ArrowLink>}
    </Flex>
  )
}

/** Pill link with an arrow that slides on hover. */
export function ArrowLink({ href, children, dark = false, external = false }: { href: string; children: ReactNode; dark?: boolean; external?: boolean }) {
  return (
    <Flex
      as={external ? 'a' : Link} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}
      display="inline-flex" align="center" gap={3} flexShrink={0} role="group"
      px={6} h="48px" rounded="full" border="1px solid" fontSize="sm" fontWeight="600"
      borderColor={dark ? 'whiteAlpha.400' : 'brand.ink'} color={dark ? 'brand.paper' : 'brand.ink'}
      _hover={{ bg: dark ? 'brand.accent' : 'brand.ink', color: dark ? 'brand.ink' : 'brand.paper', borderColor: dark ? 'brand.accent' : 'brand.ink' }}
      transition="all 0.25s"
    >
      {children}
      <Box as={FaArrowRight} boxSize="11px" transition="transform 0.25s" _groupHover={{ transform: 'translateX(4px)' }} />
    </Flex>
  )
}

/** Square icon tile. */
export function IconTile({ icon, dark = false }: { icon: IconType; dark?: boolean }) {
  return (
    <Flex w="48px" h="48px" rounded="2xl" align="center" justify="center" flexShrink={0}
      bg={dark ? 'brand.accent' : 'brand.mint'}>
      <Icon as={icon} boxSize="18px" color={dark ? 'brand.ink' : 'brand.primary'} />
    </Flex>
  )
}

/** Small skill / technology pill. */
export function Tag({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <Text as="span" display="inline-block" px={3} py={1} rounded="full" fontSize="xs" fontWeight="500"
      bg={dark ? 'whiteAlpha.100' : 'brand.paper'} color={dark ? 'whiteAlpha.800' : 'gray.700'}
      border="1px solid" borderColor={dark ? 'whiteAlpha.200' : 'brand.border'}>
      {children}
    </Text>
  )
}

/** The closing "Let's talk" block at the bottom of every page. */
export function CtaBig({
  title = "Let's build something",
  highlight = 'that matters.',
  text = 'Open to consultancy engagements, partnerships, and advisory roles with development organisations across Africa.',
}: { title?: string; highlight?: string; text?: string }) {
  return (
    <Box bg="brand.forest" color="brand.paper" position="relative" overflow="hidden" py={{ base: 20, md: 32 }}>
      <Box position="absolute" right={{ base: '-120px', md: '-60px' }} top="-80px" w="420px" h="420px" rounded="full"
        border="1px solid" borderColor="whiteAlpha.200" pointerEvents="none" />
      <Box position="absolute" right={{ base: '-60px', md: '20px' }} top="0px" w="260px" h="260px" rounded="full"
        border="1px solid" borderColor="whiteAlpha.100" pointerEvents="none" />
      <Container maxW="container.xl" position="relative">
        <Eyebrow label="Open to engagements" dark />
        <Heading as="h2" mt={8} fontSize={{ base: '48px', md: '96px', lg: '112px' }} fontWeight="700"
          letterSpacing="-0.05em" lineHeight="0.95" maxW="1000px">
          {title}{' '}
          <Box as="span" fontStyle="italic" fontWeight="500" color="brand.accent">{highlight}</Box>
        </Heading>
        <Flex mt={{ base: 10, md: 14 }} pt={8} borderTop="1px solid" borderColor="whiteAlpha.300"
          direction={{ base: 'column', md: 'row' }} justify="space-between" align={{ base: 'flex-start', md: 'center' }} gap={8}>
          <Text fontSize={{ base: 'md', md: 'lg' }} color="whiteAlpha.800" maxW="520px" lineHeight="1.7">{text}</Text>
          <Flex gap={3} wrap="wrap">
            <Button as={Link} href="/contact" h="56px" px={8} rounded="full" bg="brand.accent" color="brand.ink"
              fontWeight="700" fontSize="sm" rightIcon={<FaArrowRight size={12} />}
              _hover={{ bg: 'white', transform: 'translateY(-2px)' }} transition="all 0.2s">
              Start a Conversation
            </Button>
            <ArrowLink href="mailto:opportunityjobs290@gmail.com" dark external>Email me</ArrowLink>
          </Flex>
        </Flex>
      </Container>
    </Box>
  )
}
