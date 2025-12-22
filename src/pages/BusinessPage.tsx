import type { FC } from 'react';
import { Container, Typography, Box } from '@mui/material';
import Grid from '@mui/material/Grid2';

import type { SolutionItem } from '../models/api/business/response/SolutionResponse';
import { SolutionCard } from '../components/SolutionCard';

const solutions: SolutionItem[] = [
  {
    id: 1,
    title: 'Data+Analytics',
    description: 'Reveal actionable insights about investment classes.',
  },
  {
    id: 2,
    title: 'Morningstar Wealth',
    description: 'Global insights and curated investment strategies.',
  },
  {
    id: 3,
    title: 'Morningstar Credit',
    description: 'Gain critical insights and assess credit risk.',
  },
];

const BusinessPage: FC = () => {
  return (
    <Box sx={{ bgcolor: 'background.default', py: 8, minHeight: '100vh' }}>
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          sx={{
            mb: 6,
            fontWeight: 500,
            borderLeft: '4px solid #e03226',
            pl: 2,
          }}
        >
          Morningstar professional financial solutions 📊
        </Typography>

        <Grid container spacing={3}>
          {solutions.map((item) => (
            <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <SolutionCard title={item.title} description={item.description} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default BusinessPage;
