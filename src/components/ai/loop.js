'use client';
import { Box, Typography } from '@mui/material';
import { AI_LOOP } from '@/constants/ai';

const WHO_SX = {
  Me: { background: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' },
};

export default function Loop() {
  return (
    <Box
      sx={{
        p: { xs: 2.5, md: 3.5 },
        border: '1px solid var(--line-strong)',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--bg)',
        textAlign: 'left',
        height: '100%',
      }}
    >
      <Typography
        component="h3"
        sx={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.74rem',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--fg-mute)',
          mb: 2,
        }}
      >
        {AI_LOOP.label}
      </Typography>
      <Box component="ol" sx={{ m: 0, p: 0, listStyle: 'none' }}>
        {AI_LOOP.steps.map((step) => (
          <Box
            key={step.text}
            component="li"
            sx={{
              display: 'grid',
              gridTemplateColumns: '58px 1fr',
              gap: 2,
              alignItems: 'center',
              py: 1.5,
              '& + &': { borderTop: '1px solid var(--line)' },
            }}
          >
            <Box
              component="span"
              sx={{
                justifySelf: 'start',
                minWidth: 52,
                textAlign: 'center',
                py: 0.35,
                borderRadius: 'var(--radius-pill)',
                border: '1px solid var(--line-strong)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--fg-dim)',
                ...WHO_SX[step.who],
              }}
            >
              {step.who}
            </Box>
            <Typography sx={{ fontSize: '0.98rem', color: 'var(--fg)', lineHeight: 1.5 }}>
              {step.text}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
