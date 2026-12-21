import { ArrowRight, ArrowUpRight, Compass, FileCheck2, ShieldCheck, CalendarDays, MessageSquareText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { programs } from '../data/content';
import { SectionHeading } from '../components/UI';
import { branding } from '../lib/branding';
import { BannerSlider } from '../components/BannerSlider';

const shortcuts = [
  { icon: Compass, title: 'Struktur Organisasi', text: 'Susunan kepengurusan', to: '/struktur' },
  { icon: CalendarDays, title: 'Agenda', text: 'Jadwal kegiatan', to: '/agenda' },
  { icon: FileCheck2, title: 'Pusat Dokumen', text: 'Dokumen dan publikasi', to: '/dokumen' },
  { icon: ShieldCheck, title: 'Transparansi', text: 'Informasi dan laporan publik', to: '/transparansi' },
];

export function Home() {
  return <>
    <section className="home-hero text-white">
      <div className="container-site grid items-center gap-10 py-12 lg:grid-cols-[1fr_1.12fr] lg:gap-12 lg:py-20">
        <div className="min-w-0">
          <div className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.16em] text-sage"><span className="h-px w-8 bg-gold" /> Informasi organisasi</div>
          <h1 className="font-display text-[clamp(2.7rem,5.4vw,5.1rem)] font-bold leading-[1.07] tracking-[-.055em]">{branding.organizationName}</h1>
          <p className="mt-6 max-w-[470px] text-base leading-8 text-white/80">Akses informasi organisasi, program, kegiatan, dan dokumen publik dalam satu tempat.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/profil" className="hero-primary">Profil Organisasi <ArrowUpRight size={17} /></Link>
            <Link to="/berita" className="hero-secondary">Berita & Publikasi <ArrowRight size={17} /></Link>
          </div>
        </div>
        <BannerSlider />
      </div>
    </section>
    <section className="container-site relative z-10 -mt-4">
      <nav aria-label="Akses cepat" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {shortcuts.map(item => <Link className="gloss-card group flex items-center gap-3 p-5" key={item.to} to={item.to}>
          <span className="gloss-icon"><item.icon size={22} strokeWidth={1.7} /></span>
          <span className="min-w-0"><span className="block text-sm font-bold">{item.title}</span><span className="mt-1 block text-xs leading-5 text-muted">{item.text}</span></span>
          <ArrowUpRight size={16} className="ml-auto shrink-0 text-olive transition-transform group-hover:translate-x-0.5" />
        </Link>)}
      </nav>
    </section>
    <section className="section-pad">
      <div className="container-site">
        <SectionHeading eyebrow="PROGRAM & KEBIJAKAN" title="Bidang program." description="Kategori informasi kebijakan; bukan daftar program resmi." action="Semua program" to="/program" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map(p => <Link key={p.slug} to={`/program/${p.slug}`} className="gloss-card group flex min-h-56 flex-col p-7">
            <div className="flex items-center justify-between"><span className="gloss-icon"><p.icon size={24} strokeWidth={1.6} /></span><ArrowUpRight size={19} className="text-olive transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></div>
            <h3 className="mt-6 font-display text-[22px] font-bold tracking-[-.035em]">{p.title}</h3>
            <p className="mt-3 text-sm leading-7 text-muted">{p.summary}</p>
          </Link>)}
        </div>
      </div>
    </section>
    <section className="section-pad bg-mist">
      <div className="container-site">
        <SectionHeading eyebrow="BERITA & PUBLIKASI" title="Kabar terbaru." action="Lihat berita" to="/berita" />
        <div className="grid gap-5 md:grid-cols-2"><article className="gloss-card p-7"><h2 className="font-display text-2xl font-bold">Publikasi PKB</h2><p className="mt-4 text-sm leading-7 text-muted">Informasi dan berita organisasi.</p><a className="source-link" href="https://pkb.id/" target="_blank" rel="noopener noreferrer">Situs PKB ↗</a></article><article className="gloss-card p-7"><h2 className="font-display text-2xl font-bold">Data kepemiluan</h2><p className="mt-4 text-sm leading-7 text-muted">Dokumen dan profil partai.</p><a className="source-link" href="https://infopemilu.kpu.go.id/Pemilu/2024/Detail_parpol/detail_parpol/8" target="_blank" rel="noopener noreferrer">Portal KPU ↗</a></article></div>
      </div>
    </section>
    <section className="section-pad">
      <div className="container-site grid gap-4 md:grid-cols-2">
        <Link className="gloss-card group flex flex-col items-start p-8 md:p-10" to="/visi-misi"><span className="gloss-icon"><Compass size={24} /></span><h2 className="mt-6 font-display text-3xl font-bold tracking-tight">Visi & Misi</h2><p className="mt-3 text-sm leading-7 text-muted">Informasi mengenai arah dan tujuan organisasi.</p><span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-olive">Lihat informasi <ArrowUpRight size={16} /></span></Link>
        <Link className="gloss-card group flex flex-col items-start p-8 md:p-10" to="/aspirasi"><span className="gloss-icon"><MessageSquareText size={24} /></span><h2 className="mt-6 font-display text-3xl font-bold tracking-tight">Aspirasi Masyarakat</h2><p className="mt-3 text-sm leading-7 text-muted">Informasi mengenai kanal masukan masyarakat.</p><span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-olive">Lihat informasi <ArrowUpRight size={16} /></span></Link>
      </div>
    </section>
  </>;
}
