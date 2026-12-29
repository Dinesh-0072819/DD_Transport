import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { isJourneySoundEnabled, playTruckSound } from '../../services/journeyAudio';

export const JourneyExperience: React.FC = () => {
  const navigate = useNavigate();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [screen, setScreen] = useState<'intro' | 'route' | null>(reducedMotion ? null : 'intro');
  const video = useRef<HTMLVideoElement>(null);
  const timer = useRef<number>();
  const busy = useRef(false);

  useEffect(() => {
    if (screen !== 'intro') return;
    const clip = video.current;
    if (!clip) return;
    let active = true;
    clip.muted = !isJourneySoundEnabled();
    void clip.play().catch(() => {
      // Browsers commonly block audible autoplay. Keep the visual moving.
      if (!active) return;
      clip.muted = true;
      void clip.play().catch(() => setScreen(null));
    });
    const fallback = window.setTimeout(() => setScreen(null), 7200);
    document.body.style.overflow = 'hidden';
    return () => {
      active = false;
      window.clearTimeout(fallback);
      document.body.style.overflow = '';
    };
  }, [screen]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || busy.current) return;
      const target = event.target as Element | null;
      const link = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!link || link.target || link.hasAttribute('download')) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || !['http:', 'https:'].includes(url.protocol) ||
          url.pathname.startsWith('/admin') || (url.pathname === window.location.pathname && url.search === window.location.search)) return;
      event.preventDefault();
      event.stopPropagation();
      busy.current = true;
      playTruckSound('link');
      setScreen('route');
      timer.current = window.setTimeout(() => {
        navigate(url.pathname + url.search + url.hash);
        window.scrollTo(0, 0);
        setScreen(null);
        busy.current = false;
      }, 620);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [navigate]);

  if (!screen) return null;
  if (screen === 'route') return (
    <div className="journey-screen journey-screen--route" aria-hidden="true">
      <div className="journey-screen-center"><div className="journey-screen-label"><span /> DD TRANSPORT</div>
        <h2>On the road.</h2><div className="journey-progress"><span /></div>
      </div>
    </div>
  );
  return (
    <div className="driveby-screen" aria-label="DD Transport cinematic entrance">
      <video ref={video} className="driveby-video" src="/images/lorry-drive-by.mp4"
        autoPlay playsInline preload="auto" onEnded={() => setScreen(null)}
        onError={() => setScreen(null)} aria-hidden="true" />
      <div className="driveby-shade" aria-hidden="true" />
      <div className="driveby-brand"><span>DD TRANSPORT</span><small>SIVAKASI / INDIA</small></div>
      <div className="driveby-track" aria-hidden="true"><span /></div>
    </div>
  );
};
