import { useEffect, useRef, type CSSProperties } from 'react';
import { NF, prefersReducedMotion } from '@/lib/motion';
import { LoopVideo, useLoopVideo } from './media';

const KEYS = ['car', 'matatu', 'moto', 'ped', 'bus'] as const;
type K = (typeof KEYS)[number];
const WEIGHT: Record<K, number> = { car: 0.18, matatu: 0.12, moto: 0.2, ped: 0.42, bus: 0.08 };
const ROWS: { k: K; name: string; c: string }[] = [
  { k: 'car', name: 'Car/SUV', c: '#1F9D55' },
  { k: 'matatu', name: 'Matatu', c: '#3B6AE0' },
  { k: 'moto', name: 'Motorcycle', c: '#C238B5' },
  { k: 'ped', name: 'Pedestrian', c: '#17120F' },
  { k: 'bus', name: 'Bus', c: '#D9467A' },
];

/** The Nairobi CBD feed with a sample count that climbs while it plays. */
export default function CameraRow({ id = 'film', children }: { id?: string; children?: React.ReactNode }) {
  const { videoRef, inView, button } = useLoopVideo();
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current!;
    const cell = (k: string) => list.querySelector<HTMLElement>(`[data-k="${k}"] .n`)!;
    let t: Record<K, number> = { car: 0, matatu: 0, moto: 0, ped: 0, bus: 0 };
    const render = (hit?: K) => {
      let total = 0;
      KEYS.forEach((k) => {
        total += t[k];
        cell(k).textContent = NF.format(t[k]);
      });
      cell('total').textContent = NF.format(total);
      if (hit) {
        const n = cell(hit);
        n.classList.add('is-hit');
        window.setTimeout(() => n.classList.remove('is-hit'), 60);
      }
    };
    if (prefersReducedMotion()) {
      t = { car: 41, matatu: 23, moto: 52, ped: 118, bus: 9 };
      render();
      return;
    }
    const pick = (): K => {
      const r = Math.random();
      let acc = 0;
      for (const k of KEYS) {
        acc += WEIGHT[k];
        if (r <= acc) return k;
      }
      return 'car';
    };
    let timer = 0;
    const tick = () => {
      const v = videoRef.current;
      const playing = v && !v.paused && !v.ended && v.readyState > 2 && inView.current && !document.hidden;
      if (playing && Math.random() < 0.72) {
        const k = pick();
        t[k] += 1;
        render(k);
      }
      timer = window.setTimeout(tick, 320 + Math.random() * 900);
    };
    timer = window.setTimeout(tick, 700);
    return () => window.clearTimeout(timer);
  }, [videoRef, inView]);

  return (
    <section className="cam" id={id} aria-label="I.R.I.S counting a Nairobi street">
      <div className="wrap cam__grid">
        <div className="cam__feed">
          <LoopVideo
            videoRef={videoRef}
            sources={[
              { src: '/media/iris-city-1080.mp4', media: '(min-width: 900px)' },
              { src: '/media/iris-city-720.mp4' },
            ]}
            poster="/media/iris-city-1080.jpg"
            label="I.R.I.S tracking matatus, motorcycles, cars and pedestrians in Nairobi's CBD"
          />
          {button}
          <span className="chip">Footage: DYAN KOLA / YouTube</span>
        </div>
        <aside className="sample" aria-labelledby={`${id}-sample-h`}>
          <h2 id={`${id}-sample-h`}>Sample count</h2>
          <ol className="counter-list" aria-live="off" ref={listRef}>
            {ROWS.map((r) => (
              <li key={r.k} className="counter" data-k={r.k} style={{ '--c': r.c } as CSSProperties}>
                <span className="sw" />
                <span className="name">{r.name}</span>
                <span className="n">0</span>
              </li>
            ))}
            <li className="counter counter--total" data-k="total">
              <span />
              <span className="name">All crossings</span>
              <span className="n">0</span>
            </li>
          </ol>
        </aside>
      </div>
      {children && <div className="wrap">{children}</div>}
    </section>
  );
}
