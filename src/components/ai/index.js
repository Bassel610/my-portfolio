'use client';
import { Box, Typography } from '@mui/material';
import { Reveal } from '@/atoms';
import { SectionHead } from '@/components/shared';
import { AI_POINTS, AI_SECTION } from '@/constants/ai';
import Loop from './loop';

export default function Ai() {
  return (
    <>
      <SectionHead
        number={3}
        eyebrow={AI_SECTION.eyebrow}
        title={AI_SECTION.title}
        right={AI_SECTION.right}
      />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
          gap: { xs: 4, md: 6 },
        }}
      >
        <Reveal>
          <Loop />
        </Reveal>
        <Reveal delay={0.08}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
              gap: { xs: 3, md: '36px 32px' },
              textAlign: 'left',
            }}
          >
            {AI_POINTS.map((point) => (
              <Box key={point.title}>
                <Typography
                  component="h3"
                  sx={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 500,
                    fontSize: '1.2rem',
                    letterSpacing: '-0.01em',
                    color: 'var(--fg)',
                    mb: 0.75,
                  }}
                >
                  {point.title}
                </Typography>
                <Typography sx={{ fontSize: '0.94rem', color: 'var(--fg-dim)', lineHeight: 1.6 }}>
                  {point.body}
                </Typography>
              </Box>
            ))}
          </Box>
        </Reveal>
      </Box>
    </>
  );
}
