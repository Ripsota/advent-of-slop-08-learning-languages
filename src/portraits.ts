import type { CharacterGender, CharacterId } from './types';

interface Palette {
  bg: string;
  bgAccent: string;
  skin: string;
  hair: string;
  outfit: string;
  outfitAccent: string;
}

const PALETTES: Record<CharacterId, Palette> = {
  doctor: {
    bg: '#F8E7E2',
    bgAccent: '#EBC9BE',
    skin: '#F1C6A8',
    hair: '#3A231E',
    outfit: '#FFFFFF',
    outfitAccent: '#C2412D',
  },
  'it-nerd': {
    bg: '#E3EDF6',
    bgAccent: '#C7DAEC',
    skin: '#F4CEB4',
    hair: '#242938',
    outfit: '#2E5B88',
    outfitAccent: '#E2AB2F',
  },
  'sport-freak': {
    bg: '#E2EFE7',
    bgAccent: '#C3DFCE',
    skin: '#D99E76',
    hair: '#4A2D1C',
    outfit: '#2F5D46',
    outfitAccent: '#E97D38',
  },
  travel: {
    bg: '#F9EEDB',
    bgAccent: '#EED8B4',
    skin: '#E6B48F',
    hair: '#5A3522',
    outfit: '#C57B27',
    outfitAccent: '#2A6F7B',
  },
  teacher: {
    bg: '#F2E5EC',
    bgAccent: '#E0C7D6',
    skin: '#F2CBB2',
    hair: '#6B3629',
    outfit: '#8B3A62',
    outfitAccent: '#F3D299',
  },
};

function hairMarkup(gender: CharacterGender, hair: string, id: CharacterId): string {
  if (gender === 'female') {
    if (id === 'travel') {
      return `
        <path d="M36 52 C34 25, 86 25, 84 52 L88 82 C80 86, 74 82, 74 74 L74 52 C68 42, 52 42, 46 52 L46 74 C46 82, 40 86, 32 82 Z" fill="${hair}"/>
        <path d="M38 46 C44 26, 76 26, 82 46 C72 37, 48 37, 38 46 Z" fill="${hair}"/>
      `;
    }
    return `
      <path d="M36 54 C35 24, 85 24, 84 54 L87 77 C81 79, 77 75, 76 68 L75 48 C68 38, 52 38, 45 48 L44 68 C43 75, 39 79, 33 77 Z" fill="${hair}"/>
      <path d="M38 47 C45 27, 75 27, 82 47 C70 39, 50 39, 38 47 Z" fill="${hair}"/>
    `;
  }
  if (gender === 'male') {
    return `
      <path d="M39 50 C38 26, 82 26, 81 50 C78 39, 68 35, 60 35 C52 35, 42 39, 39 50 Z" fill="${hair}"/>
      <path d="M43 34 C50 24, 72 25, 78 35 C70 31, 52 31, 43 34 Z" fill="${hair}"/>
    `;
  }
  // Non-binary: textured wavy crop / undercut
  return `
    <path d="M37 52 C35 24, 84 22, 83 50 C78 40, 66 37, 56 39 C47 41, 41 45, 37 52 Z" fill="${hair}"/>
    <path d="M42 31 C52 21, 74 22, 80 35 C71 32, 56 30, 42 31 Z" fill="${hair}"/>
  `;
}

function propsMarkup(id: CharacterId, palette: Palette): string {
  switch (id) {
    case 'doctor':
      return `
        <!-- Lab coat lapels & stethoscope -->
        <path d="M42 86 L60 105 L78 86" fill="none" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M44 85 C42 98, 48 106, 60 106 C72 106, 78 98, 76 85" fill="none" stroke="#2C353D" stroke-width="3" stroke-linecap="round"/>
        <circle cx="60" cy="108" r="4.5" fill="${palette.outfitAccent}" stroke="#2C353D" stroke-width="1.5"/>
      `;
    case 'it-nerd':
      return `
        <!-- Glasses -->
        <rect x="44" y="51" width="13" height="9" rx="3" fill="none" stroke="#1E293B" stroke-width="2.2"/>
        <rect x="63" y="51" width="13" height="9" rx="3" fill="none" stroke="#1E293B" stroke-width="2.2"/>
        <line x1="57" y1="55" x2="63" y2="55" stroke="#1E293B" stroke-width="2.2"/>
        <!-- Laptop peek -->
        <rect x="38" y="101" width="44" height="17" rx="3" fill="#CBD5E1" stroke="#475569" stroke-width="1.5"/>
        <circle cx="60" cy="109" r="2.2" fill="${palette.outfitAccent}"/>
      `;
    case 'sport-freak':
      return `
        <!-- Headband -->
        <path d="M40 43 Q60 37 80 43 L80 48 Q60 42 40 48 Z" fill="${palette.outfitAccent}"/>
        <!-- Sport zipper collar -->
        <line x1="60" y1="88" x2="60" y2="116" stroke="${palette.outfitAccent}" stroke-width="3" stroke-linecap="round"/>
      `;
    case 'travel':
      return `
        <!-- Camera strap & vintage camera -->
        <line x1="42" y1="86" x2="52" y2="105" stroke="#4A2D1C" stroke-width="2.5"/>
        <line x1="78" y1="86" x2="68" y2="105" stroke="#4A2D1C" stroke-width="2.5"/>
        <rect x="49" y="100" width="22" height="14" rx="3" fill="#2A2624"/>
        <circle cx="60" cy="107" r="4" fill="#94A3B8" stroke="#E2E8F0" stroke-width="1.2"/>
      `;
    case 'teacher':
      return `
        <!-- Round tortoiseshell glasses & scarf/book -->
        <circle cx="50.5" cy="55.5" r="6" fill="none" stroke="#5C2D1B" stroke-width="2"/>
        <circle cx="69.5" cy="55.5" r="6" fill="none" stroke="#5C2D1B" stroke-width="2"/>
        <line x1="56.5" y1="55.5" x2="63.5" y2="55.5" stroke="#5C2D1B" stroke-width="2"/>
        <path d="M46 86 Q60 96 74 86 L70 100 Q60 105 50 100 Z" fill="${palette.outfitAccent}"/>
      `;
  }
}

export function renderPortraitSvg(id: CharacterId, gender: CharacterGender, size = 112): string {
  const p = PALETTES[id];
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="60" cy="60" r="58" fill="${p.bg}" stroke="${p.bgAccent}" stroke-width="3"/>
      <circle cx="93" cy="28" r="10" fill="${p.bgAccent}" opacity="0.65"/>
      <circle cx="24" cy="84" r="7" fill="${p.bgAccent}" opacity="0.55"/>
      <!-- Shoulders -->
      <path d="M24 114 C26 91, 41 84, 60 84 C79 84, 94 91, 96 114 Z" fill="${p.outfit}" stroke="#241612" stroke-opacity="0.12" stroke-width="1.5"/>
      <!-- Neck -->
      <rect x="52" y="72" width="16" height="16" rx="7" fill="${p.skin}"/>
      <!-- Back hair for female -->
      ${gender === 'female' ? hairMarkup(gender, p.hair, id) : ''}
      <!-- Ears -->
      <circle cx="39" cy="57" r="4.5" fill="${p.skin}"/>
      <circle cx="81" cy="57" r="4.5" fill="${p.skin}"/>
      <!-- Head -->
      <rect x="40" y="34" width="40" height="44" rx="20" fill="${p.skin}"/>
      <!-- Blush -->
      <ellipse cx="47" cy="63" rx="4.2" ry="2.2" fill="#E47A6E" opacity="0.35"/>
      <ellipse cx="73" cy="63" rx="4.2" ry="2.2" fill="#E47A6E" opacity="0.35"/>
      <!-- Eyes -->
      <circle cx="50.5" cy="55.5" r="2.3" fill="#241612"/>
      <circle cx="69.5" cy="55.5" r="2.3" fill="#241612"/>
      <!-- Brows -->
      <path d="M46 49.5 Q50.5 47.5 55 49.5" stroke="${p.hair}" stroke-width="2" stroke-linecap="round"/>
      <path d="M65 49.5 Q69.5 47.5 74 49.5" stroke="${p.hair}" stroke-width="2" stroke-linecap="round"/>
      <!-- Warm smile -->
      <path d="M53 66 Q60 72 67 66" stroke="#8C3D35" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <!-- Front hair for male/nonbinary -->
      ${gender !== 'female' ? hairMarkup(gender, p.hair, id) : ''}
      <!-- Signature props -->
      ${propsMarkup(id, p)}
    </svg>
  `;
}
