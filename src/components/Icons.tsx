export const PauseIcon = () => (
  <svg className="i-pause" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3" y="2" width="3.4" height="12" rx="1" /><rect x="9.6" y="2" width="3.4" height="12" rx="1" /></svg>
);
export const PlayIcon = () => (
  <svg className="i-play" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.5v11a.8.8 0 0 0 1.2.7l9-5.5a.8.8 0 0 0 0-1.4l-9-5.5A.8.8 0 0 0 4 2.5Z" /></svg>
);
/** The Afrigentic "A" mark, used as an avatar in chats and cards. */
export const AMark = ({ stroke = '#17120F', width = 3.4 }: { stroke?: string; width?: number }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20 12 4l8 16" /></svg>
);
export const Ticks = () => (
  <span className="ticks"><svg viewBox="0 0 16 11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m1 6 3 3 6-7M6 9l1 0 7-8" /></svg></span>
);
