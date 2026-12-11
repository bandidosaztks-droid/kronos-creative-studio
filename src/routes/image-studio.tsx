import { createFileRoute } from '@tanstack/react-router';
import { ComingSoon } from '@/components/kronos/dashboard';
import { sectionHead } from '@/lib/kronos/sections';

export const Route = createFileRoute('/image-studio')({
  head: () => sectionHead('Image Studio'),
  component: () => <ComingSoon title="Image Studio" />,
});
