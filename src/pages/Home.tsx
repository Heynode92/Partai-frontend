import { ArrowRight, ArrowUpRight, CalendarDays, Landmark, MapPinned, Files } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BannerSlider } from '../components/BannerSlider';
import { Sources, Topics } from '../components/UI';
import { publications } from '../data/publications';
import { branding } from '../lib/branding';

const shortcuts = [
  { icon: Landmark, title: 'Struktur Organisasi', path: '/struktur' },
  { icon: CalendarDays, title: 'Agenda Kegiatan', path: '/agenda' },
  { icon: MapPinned, title: 'Direktori Wilayah', path: '/wilayah' },
  { icon: Files, title: 'Transparansi', path: '/transparansi' },
];

export function Home() {
  const words = branding.organizationName.split(' ');
  const last = words.pop();
  return <>
    <section className="cover">
      <div className="wrap lead">
        <div className="copy">
          <div className="kicker">Portal informasi {branding.name}</div>
          <h1>{words.join(' ')} <em>{last}</em></h1>
          <p>Kenali sejarah, struktur organisasi, dan kegiatan {branding.name} melalui informasi dan dokumen publik.</p>
          <div className="actions">
            <Link to="/profil" className="button">Profil Partai <ArrowRight size={18} /></Link>
            <Link to="/visi-misi" className="inline-action">Visi dan Misi <ArrowUpRight size={17} /></Link>
          </div>
        </div>
        <BannerSlider />
      </div>
    </section>
    <nav aria-label="Akses cepat" className="quick">
      <div className="wrap">
        {shortcuts.map(item => <Link key={item.path} to={item.path}>
          <item.icon size={28} strokeWidth={1.4} />
          {item.title}<ArrowUpRight size={17} />
        </Link>)}
      </div>
    </nav>
    <section className="wrap block-space" data-reveal>
      <div className="section-heading">
        <div><span className="kicker">Program dan kebijakan</span><h2>Bidang program</h2></div>
        <Link to="/program" className="inline-action">Semua program <ArrowRight size={17} /></Link>
      </div>
      <p>Contoh topik kebijakan di bawah ini bukan daftar program resmi {branding.name}.</p>
      <Topics />
    </section>
    <section className="publications">
      <div className="wrap block-space" data-reveal>
        <div>
          <span className="kicker">Sumber informasi</span>
          <h2>Berita dan publikasi</h2>
          <Link className="inline-action" to="/berita">Halaman berita <ArrowRight size={17} /></Link>
        </div>
        <Sources entries={publications.news.entries} />
      </div>
    </section>
    <div className="wrap actions block-space" data-reveal>
      <h2 className="mr-auto">Layanan masyarakat</h2>
      <Link to="/aspirasi" className="inline-action">Aspirasi masyarakat <ArrowUpRight size={18} /></Link>
      <Link to="/kontak" className="button">Hubungi sekretariat <ArrowRight size={18} /></Link>
    </div>
  </>;
}
