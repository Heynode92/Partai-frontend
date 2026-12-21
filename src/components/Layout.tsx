import { useEffect,useState } from 'react';
import { branding } from '../lib/branding';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
const { name, tagline, logo } = branding;
const primary=[{title:'Beranda',to:'/'},{title:'Tentang Kami',to:'/profil'},{title:'Program',to:'/program'},{title:'Berita',to:'/berita'},{title:'Organisasi',to:'/struktur'}];
const secondary=[{title:'Visi & Misi',to:'/visi-misi'},{title:'Tokoh',to:'/tokoh'},{title:'Agenda',to:'/agenda'},{title:'Wilayah',to:'/wilayah'},{title:'Transparansi',to:'/transparansi'},{title:'Dokumen',to:'/dokumen'},{title:'Keanggotaan',to:'/keanggotaan'},{title:'Aspirasi',to:'/aspirasi'},{title:'Kontak',to:'/kontak'}];
function Brand({light=false}:{light?:boolean}){
  return <Link to="/" className={`inline-flex shrink-0 items-center gap-3 ${light?'text-white':'text-ink'}`} aria-label={`${name}, kembali ke beranda`}>
    <img src={logo} alt="" width={56} height={56} className="brand-logo" />
    <span className="flex min-w-0 flex-col leading-none"><span className="font-display text-[22px] font-extrabold tracking-tight">{name.toUpperCase()}</span><span className="mt-1.5 max-w-[180px] text-[10px] font-semibold leading-tight opacity-75">{tagline}</span></span>
  </Link>;
}
function Header(){const[menuOpen,setMenuOpen]=useState(false);const[moreOpen,setMoreOpen]=useState(false);const{pathname}=useLocation();useEffect(()=>{setMenuOpen(false);setMoreOpen(false);window.scrollTo({top:0,behavior:'instant'})},[pathname]);useEffect(()=>{document.body.style.overflow=menuOpen?'hidden':'';return()=>{document.body.style.overflow=''}},[menuOpen]);return <><div className="hidden border-b border-white/10 bg-forest text-white/65 lg:block"><div className="container-site flex h-9 items-center justify-between text-[11px]"><span>Informasi organisasi</span><div className="flex gap-7"><Link to="/transparansi">Transparansi</Link><Link to="/dokumen">Pusat Dokumen</Link><Link to="/kontak">Hubungi Kami</Link></div></div></div><header className="sticky top-0 z-40 border-b border-border site-header"><div className="container-site flex h-[84px] items-center justify-between gap-3 xl:gap-7"><Brand/><nav className="hidden items-center gap-7 xl:flex" aria-label="Navigasi utama">{primary.map(n=><NavLink end={n.to==='/'} key={n.to} to={n.to} className={({isActive})=>`nav-link ${isActive?'text-forest after:scale-x-100':''}`}>{n.title}</NavLink>)}<div className="relative"><button type="button" onClick={()=>setMoreOpen(v=>!v)} aria-expanded={moreOpen} className="nav-link flex items-center gap-1">Lainnya<ChevronDown className="size-4"/></button>{moreOpen&&<div className="absolute right-0 top-11 grid w-[320px] grid-cols-2 gap-1 border border-border bg-white p-3 shadow-xl">{secondary.map(n=><Link key={n.to} to={n.to} className="p-3 text-[13px] font-medium hover:bg-mist">{n.title}</Link>)}</div>}</div></nav><Link to="/keanggotaan" className="button-primary ml-auto hidden sm:inline-flex">Keanggotaan<ArrowRight className="size-4"/></Link><button type="button" onClick={()=>setMenuOpen(v=>!v)} aria-label={menuOpen?'Tutup navigasi':'Buka navigasi'} aria-expanded={menuOpen} className="grid size-11 shrink-0 place-items-center border border-border xl:hidden">{menuOpen?<X className="size-5"/>:<Menu className="size-5"/>}</button></div></header>{menuOpen&&<div className="fixed inset-x-0 bottom-0 top-[84px] z-50 overflow-y-auto bg-paper p-5 shadow-2xl lg:top-[120px] xl:hidden"><nav className="container-site grid gap-1 sm:grid-cols-2" aria-label="Navigasi seluler">{[...primary,...secondary].map(n=><Link key={n.to} to={n.to} onClick={()=>setMenuOpen(false)} className="border-b border-border py-4 font-medium">{n.title}</Link>)}</nav></div>}</>}
function Footer(){return <footer className="site-footer text-white"><div className="container-site py-16"><div className="grid gap-12 border-b border-white/15 pb-14 lg:grid-cols-[1.6fr_1fr_1fr_1fr]"><div><Brand light/><p className="mt-6 max-w-[350px] text-sm leading-7 text-white/60">Informasi organisasi, program, kegiatan, dan dokumen publik.</p><p className="mt-6 text-xs text-white/40">Situs ini belum diverifikasi sebagai situs resmi organisasi.</p></div><div><h3 className="font-display font-semibold">Organisasi</h3><div className="mt-6 flex flex-col gap-3 text-sm text-white/60"><Link to="/profil">Profil</Link><Link to="/visi-misi">Visi & Misi</Link><Link to="/struktur">Struktur</Link><Link to="/tokoh">Tokoh</Link></div></div><div><h3 className="font-display font-semibold">Informasi</h3><div className="mt-6 flex flex-col gap-3 text-sm text-white/60"><Link to="/program">Program</Link><Link to="/berita">Berita</Link><Link to="/agenda">Agenda</Link><Link to="/transparansi">Transparansi</Link></div></div><div><h3 className="font-display font-semibold">Partisipasi</h3><div className="mt-6 flex flex-col gap-3 text-sm text-white/60"><Link to="/aspirasi">Aspirasi</Link><Link to="/keanggotaan">Keanggotaan</Link><Link to="/dokumen">Dokumen</Link><Link to="/kontak">Kontak</Link></div></div></div><div className="flex flex-col justify-between gap-3 pt-6 text-xs text-white/45 sm:flex-row"><span>© {new Date().getFullYear()} {name}. Hak cipta dilindungi.</span><span>Informasi publik & partisipasi masyarakat.</span></div></div></footer>}
function useScrollReveal(pathname: string) {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const main = document.querySelector('main');
    if (!main) return;
    const targets = Array.from(main.querySelectorAll<HTMLElement>('section.section-pad > .container-site'));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('scroll-reveal-visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });
    for (const target of targets) {
      if (target.getBoundingClientRect().top < window.innerHeight - 24) continue;
      target.classList.add('scroll-reveal');
      observer.observe(target);
    }
    return () => {
      observer.disconnect();
      targets.forEach(target => target.classList.remove('scroll-reveal', 'scroll-reveal-visible'));
    };
  }, [pathname]);
}
export function Layout(){const {pathname}=useLocation();useScrollReveal(pathname);return <div className="flex min-h-screen flex-col"><Header/><main className="flex-1"><Outlet/></main><Footer/></div>}

