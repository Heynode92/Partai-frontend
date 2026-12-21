import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EmptyState, Page, Publication, Sources, Topics } from '../components/UI';
import { programs } from '../data/content';
import { officerRecordDate, people } from '../data/people';
import { publications, sources } from '../data/publications';

export const Profile = () => <Publication data={publications.profile} />;
export const Vision = () => <Publication data={publications.vision} />;
export const News = () => <Publication data={publications.news} />;
export const Events = () => <Publication data={publications.events} />;
export const Regions = () => <Publication data={publications.regions} />;
export const Transparency = () => <Publication data={publications.transparency} />;
export const Documents = () => <Publication data={publications.documents} />;
export const Membership = () => <Publication data={publications.membership} />;
export const Aspirations = () => <Publication data={publications.aspirations} />;
export const Contact = () => <Publication data={publications.contact} />;

export function Programs() {
  return <Page tag="Kebijakan" title="Bidang program"
    description="Kategori berikut adalah contoh topik kebijakan, bukan daftar program resmi PKB.">
    <Topics />
  </Page>;
}

export function ProgramDetail() {
  const { slug } = useParams();
  const topic = programs.find(item => item.slug === slug);
  if (!topic) return <NotFound />;
  return <Page tag={topic.category} title={topic.title} description={topic.summary}>
    <h2>Contoh topik pembahasan</h2>
    <p>Topik ini tidak mewakili komitmen resmi partai.</p>
    <ul className="rows">{topic.focus.map(item => <li key={item}>{item}</li>)}</ul>
    <Link to="/program" className="inline-action">Semua program <ArrowRight /></Link>
  </Page>;
}

function PersonLinks({ rosterOnly = false }: { rosterOnly?: boolean }) {
  const entries = rosterOnly ? people.filter(person => person.officerRole) : people;
  return <div className="rows">{entries.map(person =>
    <Link key={person.slug} to={'/tokoh/' + person.slug}>
      <span><small>{rosterOnly ? person.officerRole : person.role}</small>{person.name}</span>
      <ArrowRight size={18} aria-hidden="true" />
    </Link>)}</div>;
}

export function Structure() {
  return <Page tag="Kepengurusan" title="Struktur organisasi" description={officerRecordDate}>
    <PersonLinks rosterOnly />
    <Sources entries={[{ title: 'Kepengurusan daerah', body: 'Data pengurus provinsi dan kabupaten/kota tersedia di portal KPU.',
      url: sources.commission, label: 'Direktori KPU' }]} />
  </Page>;
}

export function People() {
  return <Page tag="Organisasi" title="Profil tokoh"
    description="Tokoh pendirian, figur publik, dan pengurus yang tercatat dalam dokumen PKB, DPR RI, dan KPU.">
    <PersonLinks />
  </Page>;
}

export function PersonDetail() {
  const { slug } = useParams();
  const person = people.find(item => item.slug === slug);
  if (!person) return <NotFound />;
  return <Page tag="Profil tokoh" title={person.name} description={person.role}>
    <Sources entries={[{
      title: 'Ringkasan profil',
      body: person.officerRole ? person.summary + ' Jabatan saat ini dapat berbeda.' : person.summary,
      url: person.sourceUrl,
      label: person.sourceLabel,
    }]} />
    <Link to="/tokoh" className="inline-action">Semua tokoh <ArrowRight size={16} aria-hidden="true" /></Link>
  </Page>;
}

export function NewsDetail() {
  return <EmptyState title="Artikel tidak tersedia" description="Artikel belum diterbitkan atau tidak ditemukan."
    action="Lihat sumber berita" to="/berita" />;
}

export function NotFound() {
  return <EmptyState title="Halaman tidak ditemukan" description="404 — Alamat yang dituju tidak tersedia atau telah dipindahkan."
    action="Ke beranda" to="/" />;
}
