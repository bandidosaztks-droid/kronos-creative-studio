import { LayoutDashboard, Image, Video, Music2, ScanLine, Bot, Boxes, Library, History, Settings2 } from 'lucide-react';

export const sections = [
  { title: 'Dashboard', path: '/', icon: LayoutDashboard },
  { title: 'Image Studio', path: '/image-studio', icon: Image },
  { title: 'Video Studio', path: '/video-studio', icon: Video },
  { title: 'Music Studio', path: '/music-studio', icon: Music2 },
  { title: 'Scene Generator', path: '/scene-generator', icon: ScanLine },
  { title: 'AI Agents', path: '/ai-agents', icon: Bot },
  { title: 'Model Manager', path: '/model-manager', icon: Boxes },
  { title: 'My Library', path: '/my-library', icon: Library },
  { title: 'History', path: '/history', icon: History },
  { title: 'Settings', path: '/settings', icon: Settings2 },
] as const;

export function sectionHead(title: string) {
  const description = `${title} — KRONOS CREATIVE AI. YOUR PERSONAL AI CREATIVE STUDIO.`;
  return { meta: [
    { title: `${title} | KRONOS CREATIVE AI` },
    { name: 'description', content: description },
    { property: 'og:title', content: `${title} | KRONOS CREATIVE AI` },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ] };
}
