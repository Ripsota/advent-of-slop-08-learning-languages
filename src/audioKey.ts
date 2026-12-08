import type { CharacterGender } from './types';

export type AudioVoice = CharacterGender | 'shared';

function fnv1a32(bytes: Uint8Array, seed: number): string {
  let hash = seed >>> 0;
  for (const b of bytes) {
    hash ^= b;
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
}

export function getAudioKey(voice: AudioVoice, text: string): string {
  const input = `${voice}|${text.trim()}`;
  const bytes = new TextEncoder().encode(input);
  const h1 = fnv1a32(bytes, 0x811c9dc5);
  const h2 = fnv1a32(bytes, 0x9e3779b9);
  return `${voice}-${h1}${h2}`;
}
