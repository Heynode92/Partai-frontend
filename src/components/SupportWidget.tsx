import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, ChevronRight, Files, House, Mail, MessageCircleMore, MessageSquareText, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { branding } from '../lib/branding';
import './SupportWidget.css';

const topics = [
  {
    id: 'contact',
    question: 'Kontak sekretariat',
    answer: 'Email, nomor telepon, dan alamat sekretariat bisa kamu lihat di halaman Kontak Organisasi.',
    to: '/kontak',
    action: 'Buka kontak',
  },
  {
    id: 'aspirations',
    question: 'Sampaikan aspirasi',
    answer: 'Cek rujukan kanal aspirasi di halaman ini. Panduan chat ini tidak mengirim pesan ke sekretariat.',
    to: '/aspirasi',
    action: 'Lihat kanal aspirasi',
  },
  {
    id: 'documents',
    question: 'Cari dokumen',
    answer: 'AD/ART dan Manifesto tersedia di Pusat Dokumen. Kamu bisa membukanya dari sana.',
    to: '/dokumen',
    action: 'Buka Pusat Dokumen',
  },
] as const;

type SupportTopic = typeof topics[number];

const welcomeLinks = [
  { to: topics[0].to, label: 'Kontak sekretariat', detail: 'Email, telepon, dan alamat', icon: Mail, accent: 'jade' },
  { to: topics[1].to, label: 'Aspirasi masyarakat', detail: 'Lihat kanal yang tersedia', icon: MessageSquareText, accent: 'gold' },
  { to: topics[2].to, label: 'Pusat dokumen', detail: 'AD/ART dan dokumen publik', icon: Files, accent: 'pine' },
] as const;

function AssistantAvatar() {
  return <span className="support-avatar" aria-hidden="true"><MessageCircleMore size={16} strokeWidth={1.8} /></span>;
}

export function SupportWidget() {
  const panelId = useId();
  const headingId = useId();
  const transcript = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [turns, setTurns] = useState<SupportTopic[]>([]);

  useEffect(() => {
    if (moveFocus.current) {
      moveFocus.current = false;
      heading.current?.focus({ preventScroll: true });
    }
  }, [chatOpen]);

  function changeView(chat: boolean) {
    moveFocus.current = true;
    setChatOpen(chat);
  }

  useEffect(() => {
    const log = transcript.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [chatOpen, turns]);

  return <div className="support-widget">
    <button ref={launcher} type="button" className="support-launcher support-trigger"
      popoverTarget={panelId} aria-label="Bantuan situs" aria-controls={panelId}>
      <MessageCircleMore size={25} strokeWidth={1.8} aria-hidden="true" />
    </button>
    <Link to={topics[0].to} className="support-launcher support-fallback" aria-label="Buka kontak sekretariat">
      <MessageCircleMore size={25} strokeWidth={1.8} aria-hidden="true" />
    </Link>
    <section className="support-panel" id={panelId} popover="auto" aria-labelledby={headingId}
      data-view={chatOpen ? 'chat' : 'welcome'}
      onToggle={event => {
        if (event.currentTarget.matches(':popover-open')) close.current?.focus({ preventScroll: true });
        else {
          setChatOpen(false);
          if (document.activeElement === document.body) launcher.current?.focus({ preventScroll: true });
        }
      }}>
      <button ref={close} type="button" className="support-close" popoverTarget={panelId} popoverTargetAction="hide"
        aria-label="Tutup bantuan"><X size={19} aria-hidden="true" /></button>
      {!chatOpen ? <div className="support-welcome">
        <div className="support-welcome-hero">
          <span className="support-brand-mark"><img src={branding.logo} alt="" width="44" height="44" /></span>
          <h2 ref={heading} tabIndex={-1} id={headingId}>Selamat datang</h2>
          <p>Temukan bantuan dan informasi di portal {branding.name}.</p>
        </div>
        <ul className="support-menu" aria-label="Layanan pengunjung">
          <li><button type="button" onClick={() => changeView(true)}>
            <span className="support-menu-icon" data-accent="emerald"><MessageCircleMore size={20} aria-hidden="true" /></span>
            <span><strong>{turns.length ? 'Lanjutkan percakapan' : 'Mulai percakapan'}</strong><small>Panduan otomatis dengan pilihan topik</small></span>
            <ChevronRight size={17} aria-hidden="true" />
          </button></li>
          {welcomeLinks.map(({ to, label, detail, icon: Icon, accent }) => <li key={to}><Link to={to}>
            <span className="support-menu-icon" data-accent={accent}><Icon size={19} aria-hidden="true" /></span>
            <span><strong>{label}</strong><small>{detail}</small></span>
            <ChevronRight size={17} aria-hidden="true" />
          </Link></li>)}
        </ul>
      </div> : <>
      <div className="support-panel-top">
        <button type="button" className="support-panel-icon" onClick={() => changeView(false)} aria-label="Beranda bantuan">
          <House size={20} strokeWidth={1.7} aria-hidden="true" />
        </button>
        <div className="support-panel-heading">
          <h2 ref={heading} tabIndex={-1} id={headingId}>Bantuan Pengunjung</h2>
          <span>Panduan otomatis</span>
        </div>
      </div>
      <div className="support-transcript" ref={transcript} role="log" aria-label="Percakapan bantuan" tabIndex={0}>
        <div className="support-thread-label">Selamat datang</div>
        <div className="support-message support-message-in">
          <AssistantAvatar />
          <p className="support-bubble">Halo! Ada yang bisa dibantu? Pilih topik di bawah untuk mulai.</p>
        </div>
        {turns.map((topic, index) => <div className="support-turn" key={index}>
          <p className="support-bubble support-message-out"><span className="sr-only">Anda: </span>{topic.question}</p>
          <div className="support-message support-message-in">
            <AssistantAvatar />
            <div className="support-bubble">
              <p><span className="sr-only">Panduan: </span>{topic.answer}</p>
              <Link to={topic.to} className="support-action">{topic.action}<ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>)}
      </div>
      <div className="support-choices" role="group" aria-label="Pilih topik bantuan">
        <p>Pilih topik</p>
        <div>
          {topics.map(topic => <button key={topic.id} type="button"
            onClick={() => setTurns(previous => [...previous, topic])}>{topic.question}</button>)}
        </div>
      </div>
      </>}
    </section>
  </div>;
}
