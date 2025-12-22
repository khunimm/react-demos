import type { FC } from 'react';
import type { SxProps, Theme } from '@mui/material';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
} from '@mui/material';

interface NavbarProps {
  brandName?: string;
  menuItems?: string[];
  brandSx?: SxProps<Theme>;
}

export const Navbar: FC<NavbarProps> = ({
  brandName,
  menuItems = [],
  brandSx = {},
}) => {
  return (
    <AppBar
      position="sticky"
      sx={{ bgcolor: '#000', color: '#fff', elevation: 0 }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 0 } }}>
          <Typography variant="h6" sx={{ fontWeight: 900, letterSpacing: 1 }}>
            {brandName}
          </Typography>

          <Box>
            {menuItems.map((item) => (
              <Button key={item} color="inherit">
                {item}
              </Button>
            ))}

            <Button
              color="inherit"
              sx={{ ml: 2, border: '1px solid #fff', borderRadius: 0 }}
            >
              Contact Us
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};
