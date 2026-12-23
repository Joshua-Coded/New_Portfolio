'use client'

import {
  Box,
  Flex,
  HStack,
  Link as ChakraLink,
  IconButton,
  useDisclosure,
  Stack,
  Container,
  Button,
  Text,
} from '@chakra-ui/react'
import { HamburgerIcon, CloseIcon } from '@chakra-ui/icons'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Ordered the way a visitor decides: who → what you offer → proof → track record.
const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/expertise', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/work', label: 'Experience' },
]

export default function Navbar() {
  const { isOpen, onToggle, onClose } = useDisclosure()
  const pathname = usePathname()

  return (
    <Box
      as="nav"
      position="fixed"
      top={0}
      w="full"
      bg="rgba(246,245,240,0.85)"
      backdropFilter="saturate(180%) blur(20px)"
      borderBottom="1px solid"
      borderColor="brand.border"
      zIndex={1000}
    >
      <Container maxW="container.xl">
        <Flex h={16} alignItems="center" justifyContent="space-between">
          <ChakraLink as={Link} href="/" onClick={onClose} display="flex" alignItems="center" gap={2}
            _hover={{ textDecoration: 'none' }}>
            <Flex w={8} h={8} rounded="full" bg="brand.ink" color="brand.accent" align="center" justify="center"
              fontFamily="heading" fontStyle="italic" fontWeight="600" fontSize="md">
              J
            </Flex>
            <Text fontWeight="700" fontSize="md" color="brand.ink" letterSpacing="-0.02em">Joshua Alana</Text>
          </ChakraLink>

          <HStack spacing={1} display={{ base: 'none', md: 'flex' }}>
            {navLinks.map((link, i) => {
              const active = pathname === link.href
              return (
                <ChakraLink
                  key={link.href}
                  as={Link}
                  href={link.href}
                  px={4}
                  py={1.5}
                  rounded="full"
                  fontSize="sm"
                  fontWeight={active ? '600' : '500'}
                  color={active ? 'brand.paper' : 'gray.700'}
                  bg={active ? 'brand.ink' : 'transparent'}
                  _hover={{ textDecoration: 'none', bg: active ? 'brand.ink' : 'blackAlpha.50' }}
                  transition="all 0.15s"
                >
                  <Text as="sup" fontFamily="heading" fontStyle="italic" fontSize="10px" mr={1}
                    color={active ? 'brand.accent' : 'brand.primary'}>
                    0{i + 1}
                  </Text>
                  {link.label}
                </ChakraLink>
              )
            })}
          </HStack>

          <Button
            as={Link}
            href="/contact"
            display={{ base: 'none', md: 'inline-flex' }}
            size="sm"
            bg="brand.accent"
            color="brand.ink"
            fontWeight="700"
            px={5}
            h="38px"
            fontSize="sm"
            rounded="full"
            _hover={{ bg: 'brand.ink', color: 'brand.accent' }}
            transition="all 0.15s"
          >
            Let&apos;s talk
          </Button>

          <IconButton
            size="sm"
            icon={isOpen ? <CloseIcon boxSize={3} /> : <HamburgerIcon boxSize={4} />}
            aria-label="Toggle navigation"
            display={{ md: 'none' }}
            onClick={onToggle}
            variant="ghost"
            color="brand.ink"
          />
        </Flex>

        {isOpen && (
          <Box pb={5} display={{ md: 'none' }} borderTop="1px solid" borderColor="brand.border">
            <Stack spacing={0} pt={2}>
              {[...navLinks, { href: '/contact', label: 'Contact' }].map((link, i) => {
                const active = pathname === link.href
                return (
                  <ChakraLink
                    key={link.href}
                    as={Link}
                    href={link.href}
                    display="flex"
                    alignItems="baseline"
                    gap={3}
                    py={3}
                    borderBottom="1px solid"
                    borderColor="brand.border"
                    color={active ? 'brand.primary' : 'brand.ink'}
                    fontFamily="heading"
                    fontSize="2xl"
                    fontWeight="600"
                    _hover={{ textDecoration: 'none', color: 'brand.primary' }}
                    onClick={onClose}
                  >
                    <Text as="span" fontStyle="italic" fontSize="sm" color="brand.primary">0{i + 1}</Text>
                    {link.label}
                  </ChakraLink>
                )
              })}
            </Stack>
          </Box>
        )}
      </Container>
    </Box>
  )
}
