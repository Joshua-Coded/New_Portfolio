import { extendTheme } from '@chakra-ui/react'

const config = {
  initialColorMode: 'light' as const,
  useSystemColorMode: false,
}

const theme = extendTheme({
  config,
  colors: {
    brand: {
      // Editorial palette: warm paper, deep forest, ink, one vivid lime accent.
      primary: '#047857',      // emerald — links, highlights on light
      primaryDark: '#065F46',
      primaryLight: '#059669',
      primaryTint: '#6EE7B7',
      secondary: '#059669',
      secondaryDark: '#065F46',
      secondaryLight: '#10B981',
      accent: '#C6F35E',       // lime — sparing highlights on dark surfaces
      forest: '#053B2C',       // deep forest blocks
      ink: '#0B1411',          // near-black text / darkest surface
      navy: '#0B1411',
      navyLight: '#16211D',
      paper: '#F6F5F0',        // warm off-white base
      mint: '#E6F0EA',
      surface: '#F6F5F0',
      muted: '#5B635F',
      border: '#E2E0D8',       // warm hairline
      status: '#22C55E',
    },
  },
  styles: {
    global: {
      '@keyframes spin': { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
      '@keyframes pulse': { '0%, 100%': { opacity: 1, transform: 'scale(1)' }, '50%': { opacity: 0.45, transform: 'scale(1.35)' } },
      '@keyframes marquee': { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      body: {
        bg: '#F6F5F0',
        color: '#0B1411',
        fontFamily: `var(--font-inter), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
      },
      '*::selection': {
        bg: '#047857',
        color: 'white',
      },
    },
  },
  fonts: {
    heading: `var(--font-newsreader), Georgia, 'Times New Roman', serif`,
    body: `var(--font-inter), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
    mono: `'Courier New', monospace`,
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: '600',
        borderRadius: '8px',
        _focus: { boxShadow: 'none' },
      },
    },
    Input: {
      variants: {
        outline: {
          field: {
            borderRadius: '8px',
            borderColor: '#E5E7EB',
            bg: 'white',
            _hover: { borderColor: '#047857' },
            _focus: { borderColor: '#047857', boxShadow: '0 0 0 1px #047857' },
          },
        },
      },
    },
    Textarea: {
      variants: {
        outline: {
          borderRadius: '8px',
          borderColor: '#E5E7EB',
          bg: 'white',
          _hover: { borderColor: '#047857' },
          _focus: { borderColor: '#047857', boxShadow: '0 0 0 1px #047857' },
        },
      },
    },
    Select: {
      variants: {
        outline: {
          field: {
            borderRadius: '8px',
            borderColor: '#E5E7EB',
            bg: 'white',
            _hover: { borderColor: '#047857' },
            _focus: { borderColor: '#047857', boxShadow: '0 0 0 1px #047857' },
          },
        },
      },
    },
    Heading: {
      baseStyle: {
        fontWeight: 600,
        letterSpacing: '-0.015em',
      },
    },
  },
})

export default theme
