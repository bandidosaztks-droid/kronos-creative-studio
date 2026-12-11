import { createFileRoute } from '@tanstack/react-router';
import { ComingSoon } from '@/components/kronos/dashboard';
import { sectionHead } from '@/lib/kronos/sections';

export const Route = createFileRoute('/history')({
  head: () => sectionHead('History'),
  component: () => <ComingSoon title="History" />,
});
