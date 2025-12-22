import type { Theme } from '@mui/material';

export const overrides = (theme: Theme) => ({
  ...theme.components,
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 0,
        textTransform: 'none' as const,
        fontWeight: 700,
      },
    },
  },
});
