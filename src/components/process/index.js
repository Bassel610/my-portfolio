'use client';
import { Box } from '@mui/material';
import { Reveal } from '@/atoms';
import { SectionHead } from '@/components/shared';
import { PROCESS, PROCESS_SECTION } from '@/constants/process';
import ProcessCell from './cell';

export default function Process() {
  return (
    <>
      <SectionHead
        number={2}
        eyebrow={PROCESS_SECTION.eyebrow}
        title={PROCESS_SECTION.title}
        right={PROCESS_SECTION.right}
      />
      <Reveal>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, minmax(0, 1fr))',
              lg: 'repeat(3, minmax(0, 1fr))',
            },
            gap: '1px',
            background: 'var(--line)',
            border: '1px solid var(--line)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
          }}
        >
          {PROCESS.map((step, i) => (
            <ProcessCell key={step.title} index={i + 1} {...step} />
          ))}
        </Box>
      </Reveal>
    </>
  );
}
