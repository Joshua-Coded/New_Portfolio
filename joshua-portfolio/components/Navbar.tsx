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
      bg="rgba(243,248,245,0.82)"
      backdropFilter="saturate(180%) blur(20px)"
      borderBottom="1px solid"
      borderColor="blackAlpha.100"
      zIndex={1000}
    >
      <Container maxW="container.xl">
        <Flex h={16} alignItems="center" justifyContent="space-between">
          <ChakraLink
            as={Link}
            href="/"
            fontWeight="800"
            fontSize="md"
            color="gray.900"
            letterSpacing="-0.025em"
            _hover={{ textDecoration: 'none', color: 'brand.primary' }}
            transition="color 0.15s"
            onClick={onClose}
          >
            Joshua Alana
          </ChakraLink>

          <HStack spacing={1} display={{ base: 'none', md: 'flex' }}>
            {navLinks.map((link) => {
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
                  color={active ? 'brand.primary' : 'gray.600'}
                  bg={active ? 'white' : 'transparent'}
                  boxShadow={active ? '0 1px 3px rgba(17,24,39,0.08)' : 'none'}
                  _hover={{ color: 'gray.900', bg: 'white', textDecoration: 'none' }}
                  transition="all 0.15s"
                >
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
            bg="brand.primary"
            color="white"
            fontWeight="600"
            px={5}
            h="36px"
            fontSize="sm"
            rounded="full"
            _hover={{ bg: 'brand.primaryLight' }}
            transition="all 0.15s"
          >
            Contact
          </Button>

          <IconButton
            size="sm"
            icon={isOpen ? <CloseIcon boxSize={3} /> : <HamburgerIcon boxSize={4} />}
            aria-label="Toggle navigation"
            display={{ md: 'none' }}
            onClick={onToggle}
            variant="ghost"
            color="gray.700"
            _hover={{ bg: 'blackAlpha.50' }}
          />
        </Flex>

        {isOpen && (
          <Box pb={4} display={{ md: 'none' }} borderTop="1px solid" borderColor="blackAlpha.100">
            <Stack spacing={1} pt={3}>
              {[...navLinks, { href: '/contact', label: 'Contact' }].map((link) => {
                const active = pathname === link.href
                return (
                  <ChakraLink
                    key={link.href}
                    as={Link}
                    href={link.href}
                    display="block"
                    px={3}
                    py={2.5}
                    rounded="lg"
                    color={active ? 'brand.primary' : 'gray.700'}
                    fontWeight={active ? '600' : '500'}
                    fontSize="md"
                    bg={active ? 'white' : 'transparent'}
                    _hover={{ bg: 'white', textDecoration: 'none' }}
                    onClick={onClose}
                  >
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
