import { createFileRoute } from '@tanstack/react-router';
import { ComingSoon } from '@/components/kronos/dashboard';
import { sectionHead } from '@/lib/kronos/sections';

export const Route = createFileRoute('/model-manager')({
  head: () => sectionHead('Model Manager'),
  component: () => <ComingSoon title="Model Manager" />,
});
