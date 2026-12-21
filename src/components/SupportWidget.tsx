import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, MessageCircleMore, X } from 'lucide-react';
import { Link } from 'react-router-dom';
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

function AssistantAvatar() {
  return <span className="support-avatar" aria-hidden="true"><MessageCircleMore size={16} strokeWidth={1.8} /></span>;
}

export function SupportWidget() {
  const panelId = useId();
  const headingId = useId();
  const transcript = useRef<HTMLDivElement>(null);
  const [turns, setTurns] = useState<SupportTopic[]>([]);

  useEffect(() => {
    const log = transcript.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [turns]);

  return <div className="support-widget">
    <button type="button" className="support-launcher support-trigger"
      popoverTarget={panelId} aria-label="Bantuan situs" aria-controls={panelId}>
      <MessageCircleMore className="support-launcher-icon" size={25} strokeWidth={1.8} aria-hidden="true" />
      <X className="support-launcher-close" size={24} aria-hidden="true" />
    </button>
    <Link to={topics[0].to} className="support-launcher support-fallback" aria-label="Buka kontak sekretariat">
      <MessageCircleMore size={25} strokeWidth={1.8} aria-hidden="true" />
    </Link>
    <section className="support-panel" id={panelId} popover="auto" aria-labelledby={headingId}>
      <div className="support-panel-top">
        <span className="support-panel-icon" aria-hidden="true"><MessageCircleMore size={23} strokeWidth={1.7} /></span>
        <div className="support-panel-heading">
          <h2 id={headingId}>Bantuan Pengunjung</h2>
          <span>Panduan otomatis</span>
        </div>
        <button type="button" className="support-close" popoverTarget={panelId} popoverTargetAction="hide"
          aria-label="Tutup bantuan"><X size={19} aria-hidden="true" /></button>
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
    </section>
  </div>;
}
