/* eslint-disable react-refresh/only-export-components -- shared hook/data live beside their components */
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { hasIO, prefersReducedMotion } from '@/lib/motion';
import { SITES } from '@/config/sites';

export interface Logo { key: string; node: ReactNode; tall?: boolean; label?: string; href?: string }

/** A row of logos that drifts across the page with faded edges; static under reduced motion. */
export function Marquee({ label, items, reverse = false }: { label: string; items: Logo[]; reverse?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [copies, setCopies] = useState(0); // extra copies beyond the first set
  const [dur, setDur] = useState(40);
  const [off, setOff] = useState(false);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const t = track.current!;
    const measure = () => {
      const first = Array.from(t.children).slice(0, items.length) as HTMLElement[];
      const setW = first.reduce((w, el) => w + el.getBoundingClientRect().width, 0);
      if (!setW) return;
      const perHalf = Math.max(1, Math.ceil(window.innerWidth / setW));
      setCopies(perHalf * 2 - 1);
      setDur(Math.round((setW * perHalf) / 42));
    };
    measure();
    const onLoad = () => measure();
    window.addEventListener('load', onLoad);
    window.addEventListener('resize', onLoad);
    document.fonts?.ready.then(measure);
    let io: IntersectionObserver | null = null;
    if (hasIO) {
      io = new IntersectionObserver(([e]) => setOff(!e.isIntersecting));
      io.observe(root.current!);
    }
    return () => {
      window.removeEventListener('load', onLoad);
      window.removeEventListener('resize', onLoad);
      io?.disconnect();
    };
  }, [items.length]);

  const running = copies > 0;
  const render = (copy: number) =>
    items.map((it) => (
      <li key={`${copy}-${it.key}`} className={it.tall ? 'tall' : undefined} aria-hidden={copy > 0 ? true : undefined}>
        {it.href ? (
          <a href={it.href} target="_blank" rel="noopener" aria-label={it.label} tabIndex={copy > 0 ? -1 : undefined}>{it.node}</a>
        ) : it.node}
      </li>
    ));

  return (
    <div
      ref={root}
      className={`mq${reverse ? ' mq--rev' : ''}${running ? ' is-running' : ''}${off ? ' is-off' : ''}`}
      style={{ ['--dur' as string]: `${dur}s` }}
    >
      <p className="wrap mq__label">{label}</p>
      <div className="mq__viewport">
        <ul className={`mq__track${running ? '' : ' wrap'}`} ref={track}>
          {render(0)}
          {Array.from({ length: copies }, (_, i) => render(i + 1))}
        </ul>
      </div>
    </div>
  );
}

const img = (src: string, alt: string, w: number, h: number) => <img src={src} alt={alt} width={w} height={h} loading="lazy" />;

export const CLIENT_LOGOS: Logo[] = [
  { key: 'axcess', href: SITES.axcess, node: img('/brand/logos/axcess-ink.png', 'Axcess Pharmacy', 404, 125) },
  { key: 'mwihaki', tall: true, href: SITES.mwihaki, label: "Mwihaki's Intimates", node: <>{img('/brand/logos/mwihaki-ink.png', '', 215, 160)}<span className="name">Mwihaki's<br />Intimates</span></> },
  { key: 'seawell', tall: true, node: img('/brand/logos/seawell-ink.png', 'Seawell Opticians', 276, 160) },
  { key: 'liz', href: SITES.liz, node: img('/brand/logos/liz-ink.png', 'Lyzline Imports', 636, 160) },
  { key: 'rafeek', tall: true, href: SITES.rafeek, node: img('/brand/logos/rafeek-ink.png', 'Rafeek Smiles Dental', 256, 160) },
  { key: 'ghr', node: <span className="word">GHR Garage</span> },
];

export const PARTNER_LOGOS: Logo[] = [
  { key: 'lua', href: SITES.lua, node: img('/brand/logos/lua-ink.png', 'Lua AI Global', 393, 160) },
  { key: 't2', tall: true, href: SITES.t2, node: <span className="t2">{img('/brand/logos/t2cloud-ink.png', 'Triple Two Cloud', 191, 160)}</span> },
  { key: 'blackpaw', tall: true, href: SITES.blackpaw, label: 'Blackpaw Innovations', node: <>{img('/brand/logos/blackpaw-ink.png', '', 140, 160)}<span className="name">Blackpaw<br />Innovations</span></> },
  { key: 'hakiqa', href: SITES.hakiqa, node: img('/brand/logos/hakiqa-ink.svg', 'Hakiqa', 1550, 440) },
  { key: 'devlo', href: SITES.devlo, node: <span className="word word--devlo">devlo</span> },
  { key: 'chains', tall: true, href: SITES.chains, label: 'Chains ERP', node: <>{img('/brand/logos/chains-ink.png', '', 269, 320)}<span className="name">Chains<br />ERP</span></> },
];

export function TrustRows() {
  return (
    <section className="trust" aria-label="Clients and partners">
      <Marquee label="Running for" items={CLIENT_LOGOS} />
      <Marquee label="Partners" items={PARTNER_LOGOS} reverse />
    </section>
  );
}
