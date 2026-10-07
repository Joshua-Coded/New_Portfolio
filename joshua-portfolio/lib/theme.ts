import { extendTheme } from '@chakra-ui/react'

const config = {
  initialColorMode: 'light' as const,
  useSystemColorMode: false,
}

const theme = extendTheme({
  config,
  colors: {
    // "Food Systems" — drawn from the Africa Food Systems Forum logo in the
    // hero photo: forest green primary, harvest red secondary, orange and
    // gold arcs as warm accents, deep slate-green dark surface.
    brand: {
      primary: '#477534',      // forest green — CTAs, hero emphasis word, links
      primaryDark: '#3A6129',  // gradient/hover start, or accent text on light bg
      primaryLight: '#5E8E45', // gradient/hover end, lighter tint
      primaryTint: '#A9C98A',  // light green for text/icons on dark surfaces
      secondary: '#B8453A',    // harvest red — secondary accent
      secondaryDark: '#963629',
      secondaryLight: '#D9893F', // logo orange — warm end of brand gradients
      accent: '#E0A93A',       // logo gold — highlights on dark surfaces
      navy: '#1E2D26',         // deep slate-green dark surface (logo wordmark)
      navyLight: '#2A3B33',
      surface: '#F8F7F4',      // warm off-white base
      muted: '#5F625B',        // muted text
      border: '#E3DCCF',       // warm border/divider
      status: '#7FA33E',       // leaf green — "available" status dot only
    },
  },
  styles: {
    global: {
      body: {
        bg: '#F8F7F4',
        color: '#211B16',
        fontFamily: `var(--font-inter), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
      },
      '*::selection': {
        bg: '#477534',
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
            borderColor: '#E3DCCF',
            bg: 'white',
            _hover: { borderColor: '#477534' },
            _focus: { borderColor: '#477534', boxShadow: '0 0 0 1px #477534' },
          },
        },
      },
    },
    Textarea: {
      variants: {
        outline: {
          borderRadius: '8px',
          borderColor: '#E3DCCF',
          bg: 'white',
          _hover: { borderColor: '#477534' },
          _focus: { borderColor: '#477534', boxShadow: '0 0 0 1px #477534' },
        },
      },
    },
    Select: {
      variants: {
        outline: {
          field: {
            borderRadius: '8px',
            borderColor: '#E3DCCF',
            bg: 'white',
            _hover: { borderColor: '#477534' },
            _focus: { borderColor: '#477534', boxShadow: '0 0 0 1px #477534' },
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
