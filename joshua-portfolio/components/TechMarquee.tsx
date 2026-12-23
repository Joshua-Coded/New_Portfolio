'use client'
import { Box, Flex, Text } from '@chakra-ui/react'
import { motion } from 'framer-motion'

const MotionFlex = motion(Flex)

const items = [
  'Python', 'Next.js', 'PostgreSQL', 'Power BI', 'KoboToolbox', 'Docker',
  'TypeScript', 'React', 'Node.js', 'AWS', 'DHIS2', 'ODK',
]

export function TechMarquee({ dark = false }: { dark?: boolean }) {
  const doubled = [...items, ...items]
  return (
    <Box
      overflow="hidden" py={5}
      bg={dark ? '#0B1120' : '#F5F7F6'}
      borderTop="1px solid" borderBottom="1px solid"
      borderColor={dark ? 'whiteAlpha.200' : 'rgba(15,23,42,0.08)'}
    >
      <MotionFlex
        align="center"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        style={{ width: 'max-content', willChange: 'transform' }}
      >
        {doubled.map((item, i) => (
          <Flex key={i} align="center" gap={8} flexShrink={0} px={4}>
            <Box w="3px" h="3px" rounded="full" bg={dark ? 'brand.accent' : 'rgba(15,23,42,0.25)'} flexShrink={0} />
            <Text fontSize="sm" fontWeight="600" color={dark ? 'gray.400' : 'gray.600'} whiteSpace="nowrap">
              {item}
            </Text>
          </Flex>
        ))}
      </MotionFlex>
    </Box>
  )
}
