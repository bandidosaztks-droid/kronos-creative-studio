import { createFileRoute } from '@tanstack/react-router';
import { ComingSoon } from '@/components/kronos/dashboard';
import { sectionHead } from '@/lib/kronos/sections';

export const Route = createFileRoute('/video-studio')({
  head: () => sectionHead('Video Studio'),
  component: () => <ComingSoon title="Video Studio" />,
});
