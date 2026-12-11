import { createFileRoute } from '@tanstack/react-router';
import { ComingSoon } from '@/components/kronos/dashboard';
import { sectionHead } from '@/lib/kronos/sections';

export const Route = createFileRoute('/ai-agents')({
  head: () => sectionHead('AI Agents'),
  component: () => <ComingSoon title="AI Agents" />,
});
