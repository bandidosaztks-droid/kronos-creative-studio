import { createFileRoute } from '@tanstack/react-router';
import { ComingSoon } from '@/components/kronos/dashboard';
import { sectionHead } from '@/lib/kronos/sections';

export const Route = createFileRoute('/scene-generator')({
  head: () => sectionHead('Scene Generator'),
  component: () => <ComingSoon title="Scene Generator" />,
});
