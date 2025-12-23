import { type ReactNode, type CSSProperties } from 'react'; 
import { useAppTheme } from '../providers/AppThemeProvider';

interface TypographyProps {
  children: ReactNode;
  variant?: 'h1' | 'h2' | 'body1';
  color?: 'primary' | 'secondary' | 'textPrimary';
  align?: 'left' | 'center' | 'right';
  style?: CSSProperties; 
}

const variantMap = {
  h1: 'h1',
  h2: 'h2',
  body1: 'p',
} as const;

export const Typography = ({
  children,
  variant = 'body1',
  color = 'textPrimary',
  align = 'left',
  style, 
}: TypographyProps) => {
  const { theme } = useAppTheme();

  const Tag = variantMap[variant];

  const themeStyles = theme.typography[variant];

  const combinedStyles: CSSProperties = {
    display: 'block',
    textAlign: align,
    fontSize: themeStyles.fontSize,
    fontWeight: 'fontWeight' in themeStyles ? themeStyles.fontWeight : 'normal',
    color:
      color === 'textPrimary'
        ? theme.palette.text.primary
        : theme.palette[color as 'primary' | 'secondary'].main,
    transition: 'color 0.3s ease, font-size 0.3s ease', 
    ...style,
  };

  return <Tag style={combinedStyles}>{children}</Tag>;
};
