import { useEffect } from 'react';
import { useAppTheme } from '../providers/AppThemeProvider';

export const GlobalStyles = () => {
  const { theme } = useAppTheme();

  useEffect(() => {
    const body = document.body;

    body.style.backgroundColor = theme.palette.background.default;
    body.style.color = theme.palette.text.primary;
    body.style.margin = '0';
    body.style.fontFamily = theme.typography.fontFamily;
    body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
  }, [theme]);

  return null;
};
