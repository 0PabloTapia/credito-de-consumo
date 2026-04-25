'use client';

import { createTheme } from '@mui/material/styles';

// Paleta inspirada en Scotiabank: rojo Scotia como color primario,
// carbón oscuro como secundario para CTAs de alto contraste sobre el rojo.
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#EC111A',
      dark: '#B30000',
      light: '#FF3B41',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#1A1A1A',
      light: '#3A3A3A',
      dark: '#000000',
      contrastText: '#ffffff',
    },
    background: {
      default: '#F5F5F7',
      paper: '#ffffff',
    },
    text: {
      primary: '#1A1A1A',
      secondary: '#5C5C66',
    },
    divider: '#E4E4E7',
  },
  shape: {
    borderRadius: 14,
  },
  typography: {
    fontFamily:
      '"Inter", "Roboto", "Helvetica Neue", Arial, sans-serif',
    h4: { fontWeight: 700, letterSpacing: '-0.5px' },
    h5: { fontWeight: 700, letterSpacing: '-0.3px' },
    h6: { fontWeight: 600 },
    subtitle2: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 18,
          // Sombra de tres capas: contacto fino, elevación media y halo difuso
          boxShadow: [
            '0 0 0 1px rgba(16,24,40,0.04)',       // borde de 1 px casi invisible
            '0 2px 4px rgba(16,24,40,0.04)',        // sombra de contacto
            '0 8px 16px -4px rgba(16,24,40,0.08)', // elevación media
            '0 24px 48px -12px rgba(16,24,40,0.10)', // halo difuso de profundidad
          ].join(', '),
          border: 'none',
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 12, paddingInline: 18, paddingBlock: 10 },
      },
    },
    MuiSlider: {
      styleOverrides: {
        root: { height: 8 },
        thumb: {
          width: 22,
          height: 22,
          boxShadow: '0 2px 6px rgba(236,17,26,0.35)',
        },
        rail: { opacity: 0.25 },
        valueLabel: {
          backgroundColor: '#101828',
          borderRadius: 8,
          fontWeight: 600,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 12 },
      },
    },
  },
});

export default theme;
