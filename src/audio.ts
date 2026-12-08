import { getAudioKey, type AudioVoice } from './audioKey';

let audioCtx: AudioContext | null = null;
let currentAudio: HTMLAudioElement | null = null;
let soundEnabled = true;

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

export function stopSpeaking(): void {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
  if (!enabled) stopSpeaking();
}

function getContext(): AudioContext | null {
  if (!soundEnabled || typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) audioCtx = new Ctor();
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delay = 0,
): void {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Brass speed-dating desk bell */
export function playBell(): void {
  playTone(1318.5, 0.45, 'triangle', 0.09, 0);
  playTone(2637, 0.3, 'sine', 0.04, 0.01);
}

export function playFlip(): void {
  playTone(440, 0.07, 'sine', 0.035, 0);
}

export function playCorrect(): void {
  playTone(523.25, 0.14, 'triangle', 0.08, 0);
  playTone(659.25, 0.22, 'triangle', 0.08, 0.09);
}

export function playWrong(): void {
  playTone(240, 0.14, 'sawtooth', 0.04, 0);
  playTone(196, 0.2, 'sawtooth', 0.035, 0.11);
}

export function playCelebration(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => playTone(n, 0.28, 'triangle', 0.075, idx * 0.09));
}

function pickItalianVoice(voices: SpeechSynthesisVoice[], voice: AudioVoice): SpeechSynthesisVoice | undefined {
  const itVoices = voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('it'));
  if (itVoices.length === 0) return undefined;
  if (voice === 'male') {
    return (
      itVoices.find((v) => /luca|diego|paolo|cosimo|giuseppe/i.test(v.name)) ??
      itVoices.find((v) => /google/i.test(v.name)) ??
      itVoices[0]
    );
  }
  return (
    itVoices.find((v) => /isabella|elsa|federica|alice|paola|google/i.test(v.name)) ?? itVoices[0]
  );
}

function speakViaWebSpeech(text: string, rate: number, voice: AudioVoice): void {
  if (!soundEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const synth = window.speechSynthesis;
    synth.cancel();

    const dispatch = (voices: SpeechSynthesisVoice[]) => {
      if (!soundEnabled) return;
      const italianVoice = pickItalianVoice(voices, voice);
      // Do not fall back to a non-Italian system voice (which pronounces Italian like English).
      if (voices.length > 0 && !italianVoice) return;
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'it-IT';
      utter.rate = rate;
      if (italianVoice) utter.voice = italianVoice;
      synth.speak(utter);
    };

    const initialVoices = synth.getVoices();
    if (initialVoices.length > 0) {
      dispatch(initialVoices);
      return;
    }

    let fired = false;
    const onVoices = () => {
      if (fired) return;
      const loaded = synth.getVoices();
      if (loaded.length > 0) {
        fired = true;
        synth.removeEventListener('voiceschanged', onVoices);
        dispatch(loaded);
      }
    };
    synth.addEventListener('voiceschanged', onVoices);
    setTimeout(() => {
      if (!fired) {
        fired = true;
        synth.removeEventListener('voiceschanged', onVoices);
        dispatch(synth.getVoices());
      }
    }, 300);
  } catch {
    // Speech synthesis unavailable; fail silently.
  }
}

export function speakItalian(text: string, rate = 0.9, voice: AudioVoice = 'shared'): void {
  if (!soundEnabled || typeof window === 'undefined') return;
  stopSpeaking();

  const src = `./audio/${getAudioKey(voice, text)}.mp3`;
  const audio = new Audio(src);
  audio.playbackRate = Math.min(1.25, Math.max(0.75, rate / 0.9));
  currentAudio = audio;

  const fallback = () => {
    if (currentAudio === audio) currentAudio = null;
    speakViaWebSpeech(text, rate, voice);
  };

  audio.addEventListener('error', fallback, { once: true });
  void audio.play().catch(fallback);
}
