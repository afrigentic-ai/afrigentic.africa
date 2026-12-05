/* eslint-disable react-refresh/only-export-components -- shared hook/data live beside their components */
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { hasIO, playSafe, prefersReducedMotion } from '@/lib/motion';
import { PauseIcon, PlayIcon } from './Icons';

export interface Source { src: string; media?: string }

/**
 * A muted looping video that plays only while on screen, respects reduced motion,
 * and exposes a pause/play button. Returns the props for the <video> and its button.
 */
export function useLoopVideo(): {
  videoRef: RefObject<HTMLVideoElement>;
  inView: RefObject<boolean>;
  button: ReactNode;
} {
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useRef<boolean>(false);
  const userPaused = useRef<boolean>(prefersReducedMotion());
  const [paused, setPaused] = useState<boolean>(userPaused.current);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    if (!hasIO) {
      if (!userPaused.current) playSafe(v);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting;
        if (e.isIntersecting) {
          if (!userPaused.current) playSafe(v);
        } else v.pause();
      },
      { threshold: 0.05 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      playSafe(v);
      setPaused(false);
    } else {
      userPaused.current = true;
      v.pause();
      setPaused(true);
    }
  };

  const button = (
    <button className="vbtn" type="button" aria-pressed={paused} aria-label={paused ? 'Play video' : 'Pause video'} onClick={toggle}>
      <PauseIcon />
      <PlayIcon />
    </button>
  );
  return { videoRef, inView, button };
}

interface VideoProps {
  videoRef: RefObject<HTMLVideoElement>;
  sources: Source[];
  poster: string;
  label: string;
  className?: string;
  loop?: boolean;
  preload?: 'none' | 'metadata' | 'auto';
}

export function LoopVideo({ videoRef, sources, poster, label, className, loop = true, preload = 'metadata' }: VideoProps) {
  return (
    <video ref={videoRef} className={className} muted loop={loop} playsInline preload={preload} poster={poster} aria-label={label}>
      {sources.map((s) => (
        <source key={s.src} src={s.src} media={s.media} type="video/mp4" />
      ))}
    </video>
  );
}

/** A phone-framed screen recording (WhatsApp agents). */
export function PhoneVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const { videoRef, button } = useLoopVideo();
  return (
    <div className="phone">
      <LoopVideo videoRef={videoRef} sources={[{ src }]} poster={poster} label={label} />
      {button}
    </div>
  );
}

/** The carwash film, in a phone frame on a sand card. */
export function ReelVideo() {
  const { videoRef, button } = useLoopVideo();
  return (
    <div className="reel">
      <div className="reel__phone">
        <LoopVideo
          videoRef={videoRef}
          sources={[{ src: '/media/iris-carwash-reel.mp4' }]}
          poster="/media/iris-carwash-reel.jpg"
          label="Afrigentic's carwash film: the camera counts every car through the wash bay and the owner asks for the numbers on WhatsApp"
        />
      </div>
      {button}
    </div>
  );
}

/** Commercial spaces: the night clip, then the day clip, on a loop. */
export function DualVideo() {
  const box = useRef<HTMLDivElement>(null);
  const night = useRef<HTMLVideoElement>(null);
  const day = useRef<HTMLVideoElement>(null);
  const [cur, setCur] = useState(0);
  const curRef = useRef(0);
  const userPaused = useRef(prefersReducedMotion());
  const [paused, setPaused] = useState(userPaused.current);

  useEffect(() => {
    const vids = [night.current!, day.current!];
    vids.forEach((v) => (v.muted = true));
    const handlers = vids.map((v, i) => {
      const h = () => {
        const nx = (i + 1) % vids.length;
        const nv = vids[nx];
        nv.currentTime = 0;
        playSafe(nv);
        curRef.current = nx;
        setCur(nx);
        window.setTimeout(() => {
          vids[(nx + 1) % vids.length].currentTime = 0;
        }, 700);
      };
      v.addEventListener('ended', h);
      return h;
    });
    let io: IntersectionObserver | null = null;
    let seen = false;
    if (hasIO && box.current) {
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            if (!seen) {
              seen = true;
              vids[1].preload = 'auto';
            }
            if (!userPaused.current) playSafe(vids[curRef.current]);
          } else vids[curRef.current].pause();
        },
        { threshold: 0.05 },
      );
      io.observe(box.current);
    }
    return () => {
      vids.forEach((v, i) => v.removeEventListener('ended', handlers[i]));
      io?.disconnect();
    };
  }, []);

  const toggle = () => {
    const v = [night.current!, day.current!][curRef.current];
    if (v.paused) {
      userPaused.current = false;
      playSafe(v);
      setPaused(false);
    } else {
      userPaused.current = true;
      v.pause();
      setPaused(true);
    }
  };

  return (
    <div className="out__visual dual" ref={box}>
      <video ref={night} className={cur === 0 ? 'is-on' : undefined} muted playsInline preload="metadata" poster="/media/iris-road-night.jpg" aria-label="I.R.I.S counting traffic on a Nairobi highway at night, in rain">
        <source src="/media/iris-road-night.mp4" type="video/mp4" />
      </video>
      <video ref={day} className={cur === 1 ? 'is-on' : undefined} muted playsInline preload="none" poster="/media/iris-road-day.jpg" aria-label="I.R.I.S counting traffic on the Nairobi Expressway by day">
        <source src="/media/iris-road-day.mp4" type="video/mp4" />
      </video>
      <span className="tod" aria-hidden="true">{cur === 0 ? 'Night' : 'Day'}</span>
      <button className="vbtn" type="button" aria-pressed={paused} aria-label={paused ? 'Play video' : 'Pause video'} onClick={toggle}>
        <PauseIcon />
        <PlayIcon />
      </button>
      <span className="chip">Footage: Trip Is Life KE / YouTube</span>
    </div>
  );
}
