import type { FC } from 'react';
import { Typography, Card, CardContent } from '@mui/material';

interface SolutionCardProps {
  title: string;
  description: string;
}

export const SolutionCard: FC<SolutionCardProps> = ({ title, description }) => {
  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        bgcolor: 'background.paper',
        borderRadius: 0,
        border: '1px solid',
        borderColor: 'divider',
        transition: 'background-color 0.2s',
        '&:hover': { bgcolor: '#ececec' },
      }}
    >
      <CardContent sx={{ p: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          {title}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ lineHeight: 1.6 }}
        >
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
};
