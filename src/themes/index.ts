import { lightPalette } from './palette/light';
import { darkPalette } from './palette/dark';
import { breakpoints, device } from './breakpoints';

export const getTheme = (mode: 'light' | 'dark') => {
  const isMobile =
    typeof window !== 'undefined' && window.innerWidth < breakpoints.values.sm;

  return {
    palette: mode === 'light' ? lightPalette : darkPalette,
    breakpoints: breakpoints,
    media: device,
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      h1: {
        fontSize: isMobile ? '2rem' : '2.5rem',
        fontWeight: 700,
      },
      h2: {
        fontSize: isMobile ? '1.5rem' : '2rem',
        fontWeight: 600,
      },
      body1: {
        fontSize: '1rem',
        fontWeight: 400, 
        lineHeight: 1.5,
      },
      button: {
        textTransform: 'uppercase',
        fontWeight: 600,
      },
    },
    spacing: (factor: number) => `${factor * 8}px`,
  };
};

export type AppTheme = ReturnType<typeof getTheme>;
