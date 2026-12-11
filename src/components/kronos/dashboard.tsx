import { sections } from '@/lib/kronos/sections';

export function ComingSoon({ title }: { title: string }) {
  const section = sections.find(item => item.title === title);
  const Icon = section?.icon;
  return <section className="coming-page">
    <div className="page-title"><span className="section-index">{String(sections.findIndex(item => item.title === title) + 1).padStart(2, '0')}</span><h1>{title}</h1></div>
    <div className="coming-content">
      {Icon && <div className="coming-icon"><Icon size={32} strokeWidth={1.4} aria-hidden="true" /></div>}
      <p className="coming-label">COMING SOON</p>
      <div className="coming-line" aria-hidden="true" />
    </div>
  </section>;
}
