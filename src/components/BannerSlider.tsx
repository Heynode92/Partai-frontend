import { useEffect, useState } from 'react';
import { branding } from '../lib/branding';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const banners = Object.entries(import.meta.glob<string>('../assets/banner/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default',
})).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
const slideInterval = 6000;

export function BannerSlider() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!playing || hovered || banners.length < 2) return;
    const timer = window.setInterval(() => setActive(i => (i + 1) % banners.length), slideInterval);
    return () => window.clearInterval(timer);
  }, [playing, hovered, active]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => { if (media.matches) setPlaying(false); };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  if (!banners.length) return null;
  const descriptions: Record<string, string> = {
    'banner-1.jpg': 'Pengurus PKB dalam konferensi pers',
    'banner-2.jpg': 'Peringatan hari lahir PKB di atas panggung',
    'banner-3.jpg': 'Pertemuan pengurus di depan lambang PKB',
  };
  const [current] = banners[active];
  function select(index: number) {
    setPlaying(false);
    setActive((index + banners.length) % banners.length);
  }

  return <section className="gallery" aria-label="Galeri kegiatan" aria-roledescription="karusel"
    onPointerEnter={event => setHovered(event.pointerType === "mouse")} onPointerLeave={() => setHovered(false)}
    onFocusCapture={event => { if (event.target.matches(':focus-visible')) setPlaying(false); }}>
    <div className="photos">
      {banners.map(([path, url], index) => <img key={path} src={url}
        alt={descriptions[path.split('/').pop()!] ?? 'Dokumentasi ' + branding.name}
        aria-hidden={index !== active} fetchPriority={index === 0 ? 'high' : 'auto'}
        onLoad={() => setLoaded(value => ({ ...value, [path]: true }))}
        onError={() => setLoaded(value => ({ ...value, [path]: false }))} />)}
      {!loaded[current] && <span role="status">{loaded[current] === false ? 'Foto tidak tersedia' : 'Memuat foto…'}</span>}
    </div>
    {banners.length > 1 && <div className="controls">
      <button aria-label={playing ? 'Jeda galeri' : 'Putar galeri'} onClick={() => { setHovered(false); setPlaying(!playing); }}>
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <span aria-live={playing ? 'off' : 'polite'}>{String(active + 1).padStart(2, '0')} / {String(banners.length).padStart(2, '0')}</span>
      <div className="steps">{banners.map(([path], index) => <button key={path}
        aria-label={'Tampilkan foto ' + (index + 1)} aria-current={index === active}
        onClick={() => select(index)} />)}</div>
      <button aria-label="Foto sebelumnya" onClick={() => select(active - 1)}><ChevronLeft /></button>
      <button aria-label="Foto berikutnya" onClick={() => select(active + 1)}><ChevronRight /></button>
    </div>}
  </section>;
}
