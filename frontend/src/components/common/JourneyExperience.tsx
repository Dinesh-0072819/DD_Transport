import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { isJourneySoundEnabled, playTruckSound, setJourneySoundEnabled } from '../../services/journeyAudio';

function hasEntered() {
  try { return sessionStorage.getItem('dd_journey_entered') === 'yes'; } catch { return false; }
}

export const JourneyExperience: React.FC = () => {
  const navigate = useNavigate();
  const [screen, setScreen] = useState<'intro' | 'entering' | 'route' | null>(() => hasEntered() ? null : 'intro');
  const timer = useRef<number>();
  const busy = useRef(false);
  const enterButton = useRef<HTMLButtonElement>(null);

  const finishIntro = (sound: boolean) => {
    if (busy.current) return;
    busy.current = true;
    setJourneySoundEnabled(sound);
    if (sound) playTruckSound('start');
    try { sessionStorage.setItem('dd_journey_entered', 'yes'); } catch {}
    setScreen('entering');
    timer.current = window.setTimeout(() => {
      setScreen(null);
      busy.current = false;
    }, 1100);
  };

  useEffect(() => {
    document.documentElement.classList.toggle('journey-awake', isJourneySoundEnabled());
    return () => { window.clearTimeout(timer.current); };
  }, []);

  useEffect(() => {
    if (screen === 'intro') enterButton.current?.focus();
    document.body.style.overflow = screen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [screen]);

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
  return (
    <div className={`journey-screen journey-screen--${screen}`} role="dialog" aria-modal="true" aria-label="DD Transport journey">
      <div className="journey-screen-photo" aria-hidden="true" />
      <div className="journey-screen-overlay" aria-hidden="true" />
      <div className="journey-scan" aria-hidden="true" />
      <div className="journey-screen-top"><span>DD TRANSPORT</span><span>SIVAKASI / INDIA</span></div>
      <div className="journey-screen-center">
        <div className="journey-screen-label"><span /> THE ROAD EXPERIENCE</div>
        <h2>{screen === 'route' ? 'On the road.' : 'Ready for the haul?'}</h2>
        {screen === 'intro' ? (
          <>
            <p>Experience DD Transport with cinematic visuals and lorry sounds.</p>
            <div className="journey-screen-actions">
              <button ref={enterButton} type="button" onClick={() => finishIntro(true)}><Volume2 size={19} /> Enter with sound <ArrowRight size={17} /></button>
              <button type="button" onClick={() => finishIntro(false)}><VolumeX size={17} /> Enter silently</button>
            </div>
          </>
        ) : <div className="journey-progress" aria-label="Opening page"><span /></div>}
      </div>
      <div className="journey-screen-bottom"><span>FLEET EXPERIENCE</span><span>● &nbsp; DD / 01</span></div>
    </div>
  );
};
