// Short, locally synthesized truck effects. Audio starts only after a user gesture.
let audioContext: AudioContext | undefined;
let enabled = false;
try { enabled = sessionStorage.getItem('dd_journey_sound') !== 'off'; } catch {}

export const isJourneySoundEnabled = () => enabled;

export function setJourneySoundEnabled(value: boolean) {
  enabled = value;
  try { sessionStorage.setItem('dd_journey_sound', value ? 'on' : 'off'); } catch {}
  document.documentElement.classList.toggle('journey-awake', value);
  window.dispatchEvent(new Event('dd-journey-sound'));
}

export function playTruckSound(kind: 'start' | 'link' = 'link') {
  if (!enabled) return;
  try {
    const AudioClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioClass) return;
    audioContext ||= new AudioClass();
    const ctx = audioContext!;
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {});
    const t = ctx.currentTime;
    const duration = kind === 'start' ? 1.35 : 0.42;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, t);
    master.gain.exponentialRampToValueAtTime(kind === 'start' ? 0.13 : 0.065, t + 0.045);
    master.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    master.connect(ctx.destination);

    const motor = ctx.createOscillator();
    const motorFilter = ctx.createBiquadFilter();
    motor.type = 'sawtooth';
    motor.frequency.setValueAtTime(kind === 'start' ? 42 : 65, t);
    motor.frequency.exponentialRampToValueAtTime(kind === 'start' ? 92 : 100, t + duration * .48);
    motor.frequency.exponentialRampToValueAtTime(kind === 'start' ? 55 : 70, t + duration);
    motorFilter.type = 'lowpass';
    motorFilter.frequency.setValueAtTime(230, t);
    motorFilter.frequency.exponentialRampToValueAtTime(650, t + duration * .45);
    motor.connect(motorFilter).connect(master);
    motor.start(t);
    motor.stop(t + duration + .02);

    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = (Math.random() * 2 - 1) * .25;
    const noise = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 850;
    noise.buffer = buffer;
    noise.connect(filter).connect(master);
    noise.start(t);
    noise.onended = () => { noise.disconnect(); filter.disconnect(); };
    motor.onended = () => { motor.disconnect(); motorFilter.disconnect(); master.disconnect(); };
  } catch {
    // The experience still works when audio is unavailable.
  }
}
