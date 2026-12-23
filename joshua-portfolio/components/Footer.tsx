'use client'

import { Box, Container, Flex, Grid, GridItem, Icon, Text, VStack } from '@chakra-ui/react'
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'
import Link from 'next/link'
import { SlideIn } from './motion'

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/expertise', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/work', label: 'Experience' },
  { href: '/contact', label: 'Contact' },
]

const socialLinks = [
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/joshua-a-5760b3196/', label: 'LinkedIn' },
  { icon: FaGithub, href: 'https://github.com/Joshua-Coded', label: 'GitHub' },
  { icon: FaEnvelope, href: 'mailto:opportunityjobs290@gmail.com', label: 'Email' },
]

const colLabel = { fontSize: 'xs', fontWeight: '700', letterSpacing: '0.18em', textTransform: 'uppercase' as const, color: 'whiteAlpha.500', mb: 5 }

export default function Footer() {
  return (
    <Box as="footer" bg="brand.ink" color="brand.paper" overflow="hidden">
      <Container maxW="container.xl" pt={{ base: 16, md: 20 }}>
        <Grid templateColumns={{ base: '1fr', md: '2fr 1fr 1fr' }} gap={{ base: 12, md: 16 }}>
          <GridItem>
            <Text fontFamily="heading" fontSize={{ base: '2xl', md: '3xl' }} lineHeight="1.3" maxW="420px">
              IT Consultant at AGRA building technology products and data systems for agricultural
              transformation across Sub-Saharan Africa under the AFS Forum (AFSF).
            </Text>
            <Flex align="center" gap={2} mt={6}>
              <Box w={2} h={2} rounded="full" bg="brand.accent" />
              <Text fontSize="sm" color="brand.accent" fontWeight="600">Available for engagements</Text>
            </Flex>
          </GridItem>

          <GridItem>
            <Text {...colLabel}>Navigation</Text>
            <VStack align="flex-start" spacing={3}>
              {navLinks.map((l) => (
                <Text key={l.href} as={Link} href={l.href} fontSize="md" color="whiteAlpha.800"
                  _hover={{ color: 'brand.accent' }} transition="color 0.2s">
                  {l.label}
                </Text>
              ))}
            </VStack>
          </GridItem>

          <GridItem>
            <Text {...colLabel}>Contact</Text>
            <VStack align="flex-start" spacing={3}>
              <Text fontSize="md" color="whiteAlpha.800">Kigali, Rwanda · EAT (UTC+3)</Text>
              <Text as="a" href="mailto:opportunityjobs290@gmail.com" fontSize="md" color="whiteAlpha.800"
                _hover={{ color: 'brand.accent' }}>
                opportunityjobs290@gmail.com
              </Text>
              <Flex gap={2} pt={2}>
                {socialLinks.map((s) => (
                  <Flex key={s.label} as="a" href={s.href} aria-label={s.label}
                    target={s.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                    w={10} h={10} rounded="full" border="1px solid" borderColor="whiteAlpha.300"
                    align="center" justify="center" color="whiteAlpha.800"
                    _hover={{ bg: 'brand.accent', color: 'brand.ink', borderColor: 'brand.accent' }} transition="all 0.2s">
                    <Icon as={s.icon} boxSize={4} />
                  </Flex>
                ))}
              </Flex>
            </VStack>
          </GridItem>
        </Grid>

        <Flex mt={{ base: 14, md: 20 }} pt={6} borderTop="1px solid" borderColor="whiteAlpha.200"
          justify="space-between" direction={{ base: 'column', md: 'row' }} gap={2}>
          <Text fontSize="xs" color="whiteAlpha.500">© {new Date().getFullYear()} Joshua Alana. All rights reserved.</Text>
          <Text fontSize="xs" color="whiteAlpha.500">IT Consultant · AGRA · AFSF · Kigali, Rwanda</Text>
        </Flex>
      </Container>

      {/* Oversized wordmark — slides in as you reach the bottom */}
      <SlideIn from="-18%" mt={{ base: 8, md: 10 }} mb={{ base: '-3vw', md: '-2.5vw' }}>
        <Text
          aria-hidden
          fontFamily="heading" fontWeight="700" whiteSpace="nowrap" textAlign="center"
          fontSize={{ base: '22vw', md: '17vw' }} lineHeight="0.8" letterSpacing="-0.06em"
          color="whiteAlpha.100" userSelect="none"
        >
          Joshua Alana
        </Text>
      </SlideIn>
    </Box>
  )
}
