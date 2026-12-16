'use client';
import { Box, Typography } from '@mui/material';
import { ImageWithFallback, Reveal } from '@/atoms';
import { EARLIER_WORK, WORK_SECTION } from '@/constants/projects';

const LINK_SX = {
  fontSize: '0.86rem',
  fontWeight: 500,
  color: 'var(--fg)',
  textDecoration: 'underline',
  textDecorationColor: 'var(--accent-line)',
  textUnderlineOffset: '4px',
  '&:hover': { color: 'var(--accent)' },
};

function Card({ title, body, stack, image, live, code }) {
  return (
    <Box>
      <Box
        sx={{
          position: 'relative',
          aspectRatio: '16 / 10',
          overflow: 'hidden',
          borderRadius: 'var(--radius)',
          border: '1px solid var(--line)',
          mb: 1.75,
        }}
      >
        <ImageWithFallback
          src={image}
          alt={`${title} home page`}
          sx={{ objectFit: 'cover', objectPosition: 'top center' }}
        />
      </Box>
      <Typography
        component="h4"
        sx={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '1.08rem', color: 'var(--fg)' }}
      >
        {title}
      </Typography>
      <Typography sx={{ fontSize: '0.9rem', color: 'var(--fg-dim)', lineHeight: 1.5, my: 0.5 }}>
        {body}
      </Typography>
      <Typography sx={{ fontSize: '0.8rem', color: 'var(--fg-mute)', mb: 1 }}>{stack}</Typography>
      <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'center', md: 'flex-start' } }}>
        <Box component="a" href={live} target="_blank" rel="noopener noreferrer" aria-label={`${title}: live site`} sx={LINK_SX}>
          Live
        </Box>
        <Box component="a" href={code} target="_blank" rel="noopener noreferrer" aria-label={`${title}: code on GitHub`} sx={LINK_SX}>
          Code
        </Box>
      </Box>
    </Box>
  );
}

export default function Earlier() {
  return (
    <Box sx={{ mt: { xs: 8, md: 10 } }}>
      <Typography
        component="h3"
        sx={{
          fontFamily: 'var(--font-display)',
          fontWeight: 500,
          fontSize: '1.5rem',
          letterSpacing: '-0.015em',
          color: 'var(--fg)',
          mb: 3,
        }}
      >
        {WORK_SECTION.earlier}
      </Typography>
      <Reveal>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' },
            gap: { xs: 4, md: 3 },
          }}
        >
          {EARLIER_WORK.map((item) => (
            <Card key={item.title} {...item} />
          ))}
        </Box>
      </Reveal>
    </Box>
  );
}
