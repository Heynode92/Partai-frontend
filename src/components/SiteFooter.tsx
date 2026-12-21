import { ArrowUpRight, Globe, Landmark, Mail, MapPin, Phone } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { groups } from '../data/navigation';
import { secretariat, sources } from '../data/publications';
import { branding } from '../lib/branding';
import './SiteFooter.css';

const publicLinks = [...groups[1].links, ...groups[2].links].filter(([, path]) => path !== '/kontak');
const externalLinks = [
  { href: sources.party, label: 'Situs PKB', icon: Globe },
  { href: sources.commission, label: 'Profil PKB di KPU', icon: Landmark },
] as const;

function FooterNav({ title, links }: { title: string; links: ReadonlyArray<readonly [string, string]> }) {
  return <nav className="footer-section" aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {links.map(([label, path]) => <li key={path}>
        <NavLink to={path}>{label}</NavLink>
      </li>)}
    </ul>
  </nav>;
}

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-columns">
        <div className="footer-intro">
          <Link to="/" className="footer-brand" aria-label={branding.name + ', beranda'}>
            <img src={branding.logo} alt="" width="43" height="52" />
            <span><strong>{branding.name}</strong><small>{branding.organizationName}</small></span>
          </Link>
          <p>Kenali organisasi, kegiatan, dan dokumen publik {branding.name} dalam satu portal informasi.</p>
          <div className="footer-shortcuts">
            {externalLinks.map(({ href, label, icon: Icon }) => <a key={href} href={href} aria-label={label} title={label}>
              <Icon size={19} strokeWidth={1.65} aria-hidden="true" />
            </a>)}
          </div>
        </div>
        <FooterNav title="Tentang PKB" links={groups[0].links} />
        <FooterNav title="Informasi & layanan" links={publicLinks} />
        <section className="footer-section footer-contact" aria-labelledby="footer-contact-heading">
          <h2 id="footer-contact-heading">Sekretariat pusat</h2>
          <address>
            <div><MapPin size={17} aria-hidden="true" /><span>{secretariat.address}</span></div>
            <a href={'mailto:' + secretariat.email}><Mail size={17} aria-hidden="true" /> {secretariat.email}</a>
            <a href={'tel:' + secretariat.phoneUri}><Phone size={17} aria-hidden="true" /> {secretariat.phone}</a>
          </address>
          <Link to="/kontak" className="footer-contact-link">Lihat detail kontak <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </section>
      </div>
      <div className="footer-credits">
        <span>© {new Date().getFullYear()} {branding.organizationName}</span>
        <span>Situs ini belum diverifikasi sebagai situs resmi organisasi.</span>
      </div>
    </div>
  </footer>;
}
