import { extendTheme } from '@chakra-ui/react';
import '@fontsource-variable/inter'


const theme = extendTheme({
  config: {
    initialColorMode: 'light',
    useSystemColorMode: true,
  },
  colors: {
    primary: {
      '50': '#f6f7fd',
      '100': '#dcdff5',
      '200': '#bec3ed',
      '300': '#9aa1e2',
      '400': '#858edd',
      '500': '#6b75d0',
      '600': '#5a63af',
      '700': '#484f8d',
      '800': '#3d4377',
      '900': '#2c3056',
    },
    grayAlpha: {
      '50': 'rgba(249, 249, 250, 0.5)',
      '100': 'rgba(241, 241, 243, 0.5)',
      '200': 'rgba(231, 231, 234, 0.5)',
      '300': 'rgba(211, 212, 216, 0.5)',
      '400': 'rgba(171, 172, 181, 0.5)',
      '500': 'rgba(124, 126, 139, 0.5)',
      '600': 'rgba(81, 84, 101, 0.5)',
      '700': 'rgba(52, 54, 67, 0.5)',
      '800': 'rgba(30, 32, 39, 0.5)',
      '900': 'rgba(24, 25, 31, 0.5)',
    },
    lightAlpha: {
       '50': 'rgba(255, 255, 255, 0.05)',
      '100': 'rgba(255, 255, 255, 0.1)',
      '200': 'rgba(255, 255, 255, 0.2)',
      '300': 'rgba(255, 255, 255, 0.3)',
      '400': 'rgba(255, 255, 255, 0.4)',
      '500': 'rgba(255, 255, 255, 0.5)',
      '600': 'rgba(255, 255, 255, 0.6)',
      '700': 'rgba(255, 255, 255, 0.7)',
      '800': 'rgba(255, 255, 255, 0.8)',
      '900': 'rgba(255, 255, 255, 0.9)',
    },
    darkAlpha: {
       '50': 'rgba(26, 32, 44, 0.05)',
      '100': 'rgba(26, 32, 44, 0.1)',
      '200': 'rgba(26, 32, 44, 0.2)',
      '300': 'rgba(26, 32, 44, 0.3)',
      '400': 'rgba(26, 32, 44, 0.4)',
      '500': 'rgba(26, 32, 44, 0.5)',
      '600': 'rgba(26, 32, 44, 0.6)',
      '700': 'rgba(26, 32, 44, 0.7)',
      '800': 'rgba(26, 32, 44, 0.8)',
      '900': 'rgba(26, 32, 44, 0.9)',
    },
    brandAlpha: {
       '50': 'rgba(14, 165, 233, 0.05)',
      '100': 'rgba(14, 165, 233, 0.1)',
      '200': 'rgba(14, 165, 233, 0.2)',
      '300': 'rgba(14, 165, 233, 0.3)',
      '400': 'rgba(14, 165, 233, 0.4)',
      '500': 'rgba(14, 165, 233, 0.5)',
      '600': 'rgba(14, 165, 233, 0.6)',
      '700': 'rgba(14, 165, 233, 0.7)',
      '800': 'rgba(14, 165, 233, 0.8)',
      '900': 'rgba(14, 165, 233, 0.9)',
    },
  },
  styles: {
    global: (props) => ({
      body: {
        bg: props.colorMode === 'light' ? 'gray.50' : 'gray.900',
        color: props.colorMode === 'light' ? 'gray.800' : 'white',
      },
    }),
  },
  fonts: {
    heading: "'Inter Variable', sans-serif",
    body: "'Inter Variable', sans-serif",
  },
  fontSizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '3.75rem',
    '7xl': '4.5rem',
    '8xl': '6rem',
    '9xl': '8rem',
  },
  fontWeights: {
    light: '300',
    normal: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },
});

export default theme;