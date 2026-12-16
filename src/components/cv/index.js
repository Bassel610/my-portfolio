'use client';
import { Box, Typography } from '@mui/material';
import { Reveal } from '@/atoms';
import { Button, MetaCard, SectionHead } from '@/components/shared';
import { CV, CV_SECTION } from '@/constants/cv';

export default function Cv() {
  return (
    <>
      <SectionHead number={6} eyebrow={CV_SECTION.eyebrow} title={CV_SECTION.title} />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1.15fr 1fr' },
          gap: { xs: 4, md: 7 },
          alignItems: 'center',
        }}
      >
        <Reveal>
          <Typography
            sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, color: 'var(--fg-dim)', lineHeight: 1.65, mb: 3 }}
          >
            {CV.summary}
          </Typography>
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 1.5,
              justifyContent: { xs: 'center', md: 'flex-start' },
              mb: 4,
            }}
          >
            <Button href={CV.view.href} target="_blank" rel="noopener noreferrer">
              {CV.view.label}
            </Button>
            <Button
              variant="outline"
              arrow={false}
              href={CV.download.href}
              download={CV.download.fileName}
            >
              {CV.download.label}
            </Button>
          </Box>
          <Box sx={{ textAlign: 'left' }}>
            <MetaCard items={CV.facts} columns={1} />
          </Box>
        </Reveal>
        <Reveal delay={0.08}>
          <Box
            component="a"
            href={CV.view.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={CV.view.label}
            sx={{
              display: 'block',
              maxWidth: 420,
              mx: 'auto',
              aspectRatio: '4 / 4.6',
              overflow: 'hidden',
              borderRadius: 'var(--radius)',
              border: '1px solid var(--line-strong)',
              boxShadow: '0 18px 44px rgba(0, 0, 0, 0.18)',
              transition: 'transform 0.3s var(--ease-smooth)',
              '&:hover': { transform: 'translateY(-4px)' },
            }}
          >
            <Box
              component="img"
              src={CV.preview}
              alt="First page of my CV"
              loading="lazy"
              sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
            />
          </Box>
        </Reveal>
      </Box>
    </>
  );
}
