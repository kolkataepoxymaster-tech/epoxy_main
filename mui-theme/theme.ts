import { createTheme } from '@mui/material/styles';

export const academyTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#b8860b',
      light: '#ffbc1d',
      dark: '#9a7400',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#1c1f24',
      contrastText: '#ffffff',
    },
    background: {
      default: '#faf7f0',
      paper: '#ffffff',
    },
    text: {
      primary: '#282626',
      secondary: '#454a52',
    },
  },
  typography: {
    fontFamily: 'var(--font-inter), Inter, system-ui, sans-serif',
    h1: { fontFamily: 'var(--font-fraunces), Fraunces, Georgia, serif' },
    h2: { fontFamily: 'var(--font-fraunces), Fraunces, Georgia, serif' },
    h3: { fontFamily: 'var(--font-fraunces), Fraunces, Georgia, serif' },
    h4: { fontFamily: 'var(--font-fraunces), Fraunces, Georgia, serif' },
  },
  shape: {
    borderRadius: 12,
  },
});
