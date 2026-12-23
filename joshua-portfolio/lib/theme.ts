import { extendTheme } from '@chakra-ui/react'

const config = {
  initialColorMode: 'light' as const,
  useSystemColorMode: false,
}

const theme = extendTheme({
  config,
  colors: {
    // "Modern emerald" — one brand hue (emerald) on white, charcoal text and
    // dark surfaces. secondary/accent stay as emerald shades on purpose so the
    // site never mixes in other hues.
    brand: {
      primary: '#047857',      // forest green — CTAs, hero emphasis word, links
      primaryDark: '#065F46',  // gradient/hover start, or accent text on light bg
      primaryLight: '#047857', // gradient/hover end, lighter tint
      primaryTint: '#6EE7B7',  // light green for text/icons on dark surfaces
      secondary: '#047857',    // harvest red — secondary accent
      secondaryDark: '#065F46',
      secondaryLight: '#10B981', // logo orange — warm end of brand gradients
      accent: '#34D399',       // logo gold — highlights on dark surfaces
      navy: '#111827',         // deep slate-green dark surface (logo wordmark)
      navyLight: '#1F2937',
      surface: '#F9FAFB',      // warm off-white base
      muted: '#4B5563',        // muted text
      border: '#E5E7EB',       // warm border/divider
      status: '#10B981',       // leaf green — "available" status dot only
    },
  },
  styles: {
    global: {
      body: {
        bg: '#F5F7F6',
        color: '#111827',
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
