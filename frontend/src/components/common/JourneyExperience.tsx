import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { isJourneySoundEnabled, playTruckSound } from '../../services/journeyAudio';
const RollingWheel = lazy(() => import('./RollingWheel').then(module => ({ default: module.RollingWheel })));

export const JourneyExperience: React.FC = () => {
  const navigate = useNavigate();
  const [screen, setScreen] = useState<'intro' | 'route' | 'reveal' | null>(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches || (() => { try { return localStorage.getItem('dd_road_motion') === 'off'; } catch { return false; } })() ? null : 'intro');
  const timer = useRef<number>();
  const busy = useRef(false);

  useEffect(() => {
    if (screen === 'intro') {
      // Sound is attempted on entry. Browsers may require a prior user gesture.
      const soundTimer = window.setTimeout(() => { if (isJourneySoundEnabled()) playTruckSound('start'); }, 0);
      const fallback = window.setTimeout(() => setScreen('reveal'), 7000);
      return () => { window.clearTimeout(soundTimer); window.clearTimeout(fallback); };
    }
    if (screen === 'reveal') {
      timer.current = window.setTimeout(() => setScreen(null), 550);
      return () => window.clearTimeout(timer.current);
    }
  }, [screen]);

  useEffect(() => {
    document.body.style.overflow = screen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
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
      if (document.documentElement.classList.contains('road-motion-off') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
      }, 450);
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
    <div className={`wheel-intro ${screen === 'reveal' ? 'wheel-intro--reveal' : ''}`} aria-hidden="true">
      <Suspense fallback={null}><RollingWheel onComplete={() => setScreen('reveal')} /></Suspense>
      <div className="wheel-intro-brand"><span>DD TRANSPORT</span><small>SIVAKASI / ROAD LOGISTICS</small></div>
      <div className="wheel-intro-line"><span /></div>
    </div>
  );
};
