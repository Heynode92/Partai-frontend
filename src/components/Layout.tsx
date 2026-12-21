import { useEffect, useRef, useState } from 'react';
import { Files, ChevronDown, Menu, X } from 'lucide-react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { branding } from '../lib/branding';
import { groups } from '../data/navigation';

function Brand({ masthead = false }: { masthead?: boolean }) {
  return <Link to="/" className="brand" aria-label={branding.name + ', beranda'}>
    <img src={branding.logo} alt="" width="46" height="56" />
    <span>{masthead && <strong>{branding.name}</strong>}{branding.tagline}</span>
  </Link>;
}

function Directory() {
  return <div className="directory">
    {groups.map(group => <div key={group.title}>
      <h2>{group.title}</h2>
      {group.links.map(([label, path]) => <NavLink key={path} to={path}>{label}</NavLink>)}
    </div>)}
  </div>;
}

function Header() {
  const [open, setOpen] = useState('');
  const header = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const dismiss = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen('');
    };
    const desktop = matchMedia('(min-width: 1040px)');
    const reset = () => { drawer.current?.close(); setOpen(''); };
    desktop.addEventListener('change', reset);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      desktop.removeEventListener('change', reset);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, []);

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
        className={group.links.some(([, path]) => path !== "/program" && pathname.startsWith(path)) ? 'current' : ''}>
        {group.title}<ChevronDown size={15} />
      </button>
      {expanded && <div className="flyout">
        {group.links.map(([label, path]) => <NavLink key={path} to={path}>{label}</NavLink>)}
      </div>}
    </div>;
  }

  return <header ref={header} onClick={event => {
    if ((event.target as Element).closest('a')) { setOpen(''); drawer.current?.close(); }
  }}>
    <div className="wrap masthead">
      <Brand masthead />
      <nav className="desktop" aria-label="Navigasi utama">
        <NavLink to="/">Beranda</NavLink>
        {dropdown(0)}
        <NavLink to="/program">Program</NavLink>
        {dropdown(1)}
        {dropdown(2)}
      </nav>
      <Link className="button archive" to="/dokumen"><Files size={17} /> Pusat Dokumen</Link>
      <button className="mobile-toggle" aria-label="Buka navigasi" aria-haspopup="dialog"
        onClick={() => drawer.current?.showModal()}><Menu /></button>
    </div>
    <dialog ref={drawer} aria-label="Navigasi seluler">
      <div className="masthead"><Brand masthead /><button aria-label="Tutup navigasi" onClick={() => drawer.current?.close()}><X /></button></div>
      <nav><NavLink to="/">Beranda</NavLink><Directory /></nav>
    </dialog>
  </header>;
}

function Footer() {
  return <footer>
    <div className="wrap">
      <div className="footer-grid">
        <div><Brand /><p>Portal informasi organisasi, kegiatan, dan dokumen publik.</p></div>
        <nav aria-label="Peta situs"><Directory /></nav>
      </div>
      <div className="credits"><span>© {new Date().getFullYear()} {branding.organizationName}</span>
        <span>Situs ini belum diverifikasi sebagai situs resmi organisasi.</span></div>
    </div>
  </footer>;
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
    <Header key={location.pathname} />
    <main ref={main} id="content" tabIndex={-1}><Outlet /></main>
    <Footer />
  </>;
}
