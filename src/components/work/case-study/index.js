'use client';
import { Box } from '@mui/material';
import { Reveal } from '@/atoms';
import { MetaCard } from '@/components/shared';
import Gallery from '../gallery';
import Header from './header';
import Overview from './overview';
import Decisions from './decisions';

function metaItems({ role, stack, ai, note }) {
  return [
    { label: 'Role', value: role },
    { label: 'Stack', value: stack.join(' · ') },
    ai && { label: 'AI', value: ai },
    note && { label: 'Note', value: note },
  ].filter(Boolean);
}

export default function CaseStudy({ project, index, hidden }) {
  if (hidden) return null;

  return (
    <Reveal>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '1.2fr 1fr' },
          gap: { xs: 3, lg: '24px 44px' },
          gridTemplateAreas: {
            xs: '"head" "gallery" "body"',
            lg: '"gallery head" "gallery body"',
          },
        }}
      >
        <Box sx={{ gridArea: 'gallery', minWidth: 0 }}>
          <Gallery slides={project.slides} alt={project.title} />
        </Box>
        <Box sx={{ gridArea: 'head' }}>
          <Header
            index={index + 1}
            title={project.title}
            category={project.category}
            year={project.year}
            pill={project.pill}
            tag={project.tag}
            actions={project.actions}
          />
        </Box>
        <Box sx={{ gridArea: 'body', display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
          <Overview text={project.overview} />
          <Decisions items={project.decisions} />
          <MetaCard items={metaItems(project.meta)} columns={1} />
        </Box>
      </Box>
    </Reveal>
  );
}
