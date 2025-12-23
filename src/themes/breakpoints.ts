export const breakpoints = {
  values: {
    xs: 0,
    sm: 600,
    md: 960,
    lg: 1280,
    xl: 1920,
  },
};

export const device = {
  mobile: `@media (min-width: ${breakpoints.values.xs}px)`,
  tablet: `@media (min-width: ${breakpoints.values.sm}px)`,
  laptop: `@media (min-width: ${breakpoints.values.lg}px)`,
};
