import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, CalendarDays, ChevronDown, ChevronRight, CircleUserRound, Compass, Files, House, Landmark, Mail, MapPinned, Menu, MessageSquareText, Newspaper, Network, ShieldCheck, UserRound, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { branding } from '../lib/branding';
import { groups } from '../data/navigation';
import { SiteFooter } from './SiteFooter';
import { SupportWidget } from './SupportWidget';

function Brand({ masthead = false }: { masthead?: boolean }) {
  return <Link to="/" className="brand" aria-label={branding.name + ', beranda'}>
    <img src={branding.logo} alt="" width="46" height="56" />
    <span>{masthead && <strong>{branding.name}</strong>}{branding.tagline}</span>
  </Link>;
}

const navigationIcons: Record<string, LucideIcon> = {
  '/': House,
  '/profil': Landmark,
  '/visi-misi': Compass,
  '/struktur': Network,
  '/tokoh': UserRound,
  '/wilayah': MapPinned,
  '/program': BookOpen,
  '/berita': Newspaper,
  '/agenda': CalendarDays,
  '/transparansi': ShieldCheck,
  '/dokumen': Files,
  '/keanggotaan': CircleUserRound,
  '/aspirasi': MessageSquareText,
  '/kontak': Mail,
};

function MobileLink({ label, path }: { label: string; path: string }) {
  const Icon = navigationIcons[path] ?? ChevronRight;
  return <NavLink to={path} end={path === '/'} className="mobile-nav-link">
    <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
    <span>{label}</span>
    <ChevronRight size={16} aria-hidden="true" />
  </NavLink>;
}

function Header() {
  const [open, setOpen] = useState('');
  const [docked, setDocked] = useState(false);
  const identity = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const dismiss = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen('');
    };
    const desktop = matchMedia('(min-width: 1040px)');
    let identityHeight = 0;
    const updateDock = () => setDocked(identityHeight > 0 && window.scrollY >= identityHeight);
    const measureIdentity = () => {
      identityHeight = desktop.matches ? (identity.current?.offsetHeight ?? 0) : 0;
      updateDock();
    };
    const reset = () => { drawer.current?.close(); setOpen(''); measureIdentity(); };
    measureIdentity();
    desktop.addEventListener('change', reset);
    window.addEventListener('scroll', updateDock, { passive: true });
    window.addEventListener('resize', measureIdentity);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      desktop.removeEventListener('change', reset);
      window.removeEventListener('scroll', updateDock);
      window.removeEventListener('resize', measureIdentity);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, []);

  useEffect(() => {
    drawer.current?.close();
    setOpen('');
  }, [pathname]);

  function dropdown(index: number) {
    const group = groups[index];
    const expanded = open === group.title;
    return <div className="dropdown" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen('');
    }} onKeyDown={event => {
      if (event.key === 'Escape') {
        setOpen('');
        event.currentTarget.querySelector('button')?.focus();
      }
    }}>
      <button aria-expanded={expanded} onClick={() => setOpen(expanded ? '' : group.title)}
        className={group.links.some(([, path]) => path !== '/program' &&
          (pathname === path || pathname.startsWith(path + '/'))) ? 'current' : ''}>
        {group.title}<ChevronDown size={14} aria-hidden="true" />
      </button>
      {expanded && <div className="flyout">
        {group.links.map(([label, path]) => <NavLink key={path} to={path}>{label}</NavLink>)}
      </div>}
    </div>;
  }

  return <header className="site-header" data-docked={docked} ref={header} onClick={event => {
    if ((event.target as Element).closest('a')) { setOpen(''); drawer.current?.close(); }
  }}>
    <div className="site-identity" ref={identity}>
      <div className="wrap masthead site-identity-inner">
        <Brand masthead />
        <div className="site-identity-utilities">
          <span>Portal informasi publik</span>
          <Link to="/kontak"><Mail size={16} aria-hidden="true" /> Kontak sekretariat</Link>
        </div>
      </div>
    </div>
    <div className="wrap masthead site-masthead">
      <div className="compact-identity"><Brand masthead /></div>
      <nav className="desktop" aria-label="Navigasi utama">
        <NavLink to="/" end>Beranda</NavLink>
        {dropdown(0)}
        <NavLink to="/program">Program</NavLink>
        {dropdown(1)}
        {dropdown(2)}
      </nav>
      <NavLink className="button archive" to="/dokumen">
        <Files size={16} aria-hidden="true" />
        <span>Pusat Dokumen</span>
        <ChevronRight size={14} aria-hidden="true" />
      </NavLink>
      <button className="mobile-toggle" aria-label="Buka navigasi" aria-haspopup="dialog" aria-controls="mobile-navigation"
        onClick={() => drawer.current?.showModal()}><Menu /></button>
    </div>
    <dialog id="mobile-navigation" className="mobile-drawer" ref={drawer} aria-label="Navigasi seluler"
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) {
          event.currentTarget.close();
        }
      }}>
      <div className="masthead drawer-masthead">
        <Brand masthead />
        <button type="button" className="drawer-close" aria-label="Tutup navigasi"
          onClick={() => drawer.current?.close()} autoFocus><X size={22} /></button>
      </div>
      <nav className="drawer-scroll" aria-label="Menu utama seluler">
        <MobileLink label="Beranda" path="/" />
        {groups.map(group => <section className="drawer-group" key={group.title}>
          <h2>{group.title}</h2>
          {group.links.map(([label, path]) => <MobileLink key={path} label={label} path={path} />)}
        </section>)}
      </nav>
      <div className="drawer-bottom">
        <Link to="/dokumen" className="drawer-archive">
          <Files size={19} aria-hidden="true" /> Pusat Dokumen <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </dialog>
  </header>;
}

export function Layout() {
  const location = useLocation();
  const main = useRef<HTMLElement>(null);
  const previous = useRef(location.key);
  useEffect(() => {
    const node = main.current;
    if (!node) return;
    document.title = [node.querySelector('h1')?.textContent, branding.name].join(' — ');
    if (previous.current !== location.key) {
      node.focus({ preventScroll: true });
      window.scrollTo(0, 0);
      previous.current = location.key;
    }
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
    const sections = node.querySelectorAll('[data-reveal]');
    sections.forEach(section => observer.observe(section));
    return () => {
      observer.disconnect();
      sections.forEach(section => section.classList.remove('revealed'));
    };
  }, [location.key]);

  return <>
    <a href="#content" className="skip" onClick={event => { event.preventDefault(); main.current?.focus(); }}>Langsung ke konten</a>
    <Header />
    <main ref={main} id="content" tabIndex={-1}><Outlet /></main>
    <SiteFooter />
    <SupportWidget key={location.key} />
  </>;
}
