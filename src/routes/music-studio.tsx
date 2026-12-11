import { createFileRoute } from '@tanstack/react-router';
import { ComingSoon } from '@/components/kronos/dashboard';
import { sectionHead } from '@/lib/kronos/sections';

export const Route = createFileRoute('/music-studio')({
  head: () => sectionHead('Music Studio'),
  component: () => <ComingSoon title="Music Studio" />,
});
