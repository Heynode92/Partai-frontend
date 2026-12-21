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

  if (!banners.length) return null;

  function move(direction: number) {
    setActive(i => (i + direction + banners.length) % banners.length);
  }

  return (
    <section className="banner-shell min-w-0" aria-label="Galeri kegiatan" aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={event => { if (!(event.target as HTMLElement).closest('[data-playback]')) setPlaying(false); }}>
      <div className="banner-frame">
        {banners.map(([path, url], index) => (
          <img key={path} src={url} alt={`Dokumentasi kegiatan ${branding.name}, foto ${index + 1}`}
            aria-hidden={index !== active}
            className={`banner-image ${index === active ? 'is-active' : ''}`}
            fetchPriority={index === 0 ? 'high' : 'auto'} />
        ))}
      </div>
      {banners.length > 1 && <div className="banner-controls">
        <div className="flex min-w-0 items-center gap-2.5" aria-label="Pilih foto">
          {banners.map(([path], index) => (
            <button key={path} type="button" onClick={() => setActive(index)}
              className={`banner-dot ${index === active ? 'is-active' : ''}`}
              aria-label={`Tampilkan foto ${index + 1}`} aria-current={index === active ? 'true' : undefined} />
          ))}
          <span className="ml-1 text-xs tabular-nums text-white/65">{active + 1} / {banners.length}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button className="banner-button" data-playback type="button" onClick={() => setPlaying(value => !value)} aria-label={playing ? 'Jeda slideshow' : 'Putar slideshow'}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>
          <button className="banner-button" type="button" onClick={() => move(-1)} aria-label="Foto sebelumnya"><ChevronLeft size={19} /></button>
          <button className="banner-button" type="button" onClick={() => move(1)} aria-label="Foto berikutnya"><ChevronRight size={19} /></button>
        </div>
      </div>}
    </section>
  );
}
