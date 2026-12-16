'use client';
import { Box, Typography } from '@mui/material';

function renderParagraph(text) {
  // Allow **bold** segments without bringing in a markdown lib.
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <Box key={i} component="strong" sx={{ color: 'var(--fg)', fontWeight: 600 }}>
        {part}
      </Box>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function Overview({ text }) {
  return (
    <Typography sx={{ fontSize: '0.98rem', color: 'var(--fg-dim)', lineHeight: 1.65 }}>
      {renderParagraph(text)}
    </Typography>
  );
}
