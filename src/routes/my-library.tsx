import { createFileRoute } from '@tanstack/react-router';
import { ComingSoon } from '@/components/kronos/dashboard';
import { sectionHead } from '@/lib/kronos/sections';

export const Route = createFileRoute('/my-library')({
  head: () => sectionHead('My Library'),
  component: () => <ComingSoon title="My Library" />,
});
