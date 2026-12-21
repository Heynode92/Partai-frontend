import { useId } from 'react';
import { ArrowUpRight, Mail, MessageCircle, MessageSquareText, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import './SupportWidget.css';

const supportLinks = [
  { to: '/kontak', label: 'Kontak sekretariat', detail: 'Lihat email dan nomor telepon', icon: Mail },
  { to: '/aspirasi', label: 'Aspirasi masyarakat', detail: 'Lihat kanal penyampaian aspirasi', icon: MessageSquareText },
] as const;

export function SupportWidget() {
  const panelId = useId();
  const headingId = useId();
  return <div className="support-widget">
    <button type="button" className="support-launcher support-trigger"
      popoverTarget={panelId} aria-label="Bantuan situs" aria-controls={panelId}>
      <MessageCircle size={24} strokeWidth={1.8} aria-hidden="true" />
    </button>
    <Link to={supportLinks[0].to} className="support-launcher support-fallback" aria-label="Buka kontak sekretariat">
      <MessageCircle size={24} strokeWidth={1.8} aria-hidden="true" />
    </Link>
    <section className="support-panel" id={panelId} popover="auto" aria-labelledby={headingId}>
      <div className="support-panel-top">
        <span className="support-panel-icon"><MessageCircle size={21} strokeWidth={1.8} aria-hidden="true" /></span>
        <button type="button" className="support-close" popoverTarget={panelId} popoverTargetAction="hide"
          aria-label="Tutup bantuan"><X size={19} aria-hidden="true" /></button>
      </div>
      <h2 id={headingId}>Butuh bantuan?</h2>
      <p>Temukan kontak dan kanal aspirasi di bawah ini. Chat langsung belum tersedia.</p>
      <ul className="support-links">
        {supportLinks.map(({ to, label, detail, icon: Icon }) => <li key={to}>
          <Link to={to}>
            <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
            <span><strong>{label}</strong><small>{detail}</small></span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </li>)}
      </ul>
    </section>
  </div>;
}
