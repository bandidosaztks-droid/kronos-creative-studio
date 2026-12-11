import { Link, useLocation } from '@tanstack/react-router';
import { Menu, X, ChevronRight } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { sections } from '@/lib/kronos/sections';

export function Brand() {
  return <div className="brand"><svg viewBox="0 0 34 38" fill="none" aria-hidden="true"><path d="M3 3v32h7V22l15 13h9L15 18 32 3h-9L10 15V3H3Z" fill="currentColor" /></svg><div><span className="brand-name">KRONOS</span><span className="brand-subtitle">CREATIVE AI</span></div></div>;
}
export function StudioShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const current = sections.find(item => item.path === pathname)?.title ?? 'KRONOS CREATIVE AI';
  return <div className="studio-layout">
    <header className="mobile-header"><Link to="/" aria-label="KRONOS CREATIVE AI Dashboard"><Brand /></Link><Button variant="ghost" size="icon" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="studio-navigation">{open ? <X /> : <Menu />}</Button></header>
    <aside className={`studio-sidebar ${open ? 'is-open' : ''}`}>
      <Link to="/" className="sidebar-brand" aria-label="KRONOS CREATIVE AI Dashboard" onClick={() => setOpen(false)}><Brand /></Link>
      <p className="brand-tagline">YOUR PERSONAL AI<br />CREATIVE STUDIO</p>
      <div className="nav-heading">WORKSPACE</div>
      <nav id="studio-navigation" aria-label="Main navigation">{sections.map(item => <Link key={item.path} to={item.path} activeOptions={{ exact: true }} activeProps={{ className: 'nav-item active', 'aria-current': 'page' }} inactiveProps={{ className: 'nav-item' }} onClick={() => setOpen(false)}><item.icon size={18} strokeWidth={1.6} /><span>{item.title}</span><ChevronRight className="nav-chevron" size={14} /></Link>)}</nav>
      <div className="sidebar-footer"><span className="brand-dot" />KRONOS CREATIVE AI</div>
    </aside>
    <div className="studio-body"><header className="studio-header"><div className="breadcrumb"><span>Workspace</span><ChevronRight size={13} /><span className="text-foreground">{current}</span></div><span className="header-wordmark">KRONOS <span className="text-primary">/</span> CREATIVE AI</span></header><main>{children}</main><footer className="studio-footer"><span>YOUR PERSONAL AI CREATIVE STUDIO</span><span className="text-cyan">KRONOS CREATIVE AI</span></footer></div>
  </div>;
}
