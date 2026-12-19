export interface WallpaperItem {
  id: string;
  name: string;
  subtitle: string;
  url: string;
  previewGradient: string;
  accentHex: string;
  isCustom?: boolean;
  createdAt?: string;
}

function makeSilkSvg(svgBody: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">${svgBody}</svg>`
  )}`;
}

export const CURATED_WALLPAPERS: WallpaperItem[] = [
  {
    id: 'royal-blue-wave',
    name: 'Deep Royal Blue',
    subtitle: 'Luminous cobalt silk wave',
    accentHex: '#3B82F6',
    previewGradient: 'linear-gradient(135deg, #07124A 0%, #1733A8 45%, #2B62F6 100%)',
    url: makeSilkSvg(`
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#050B38"/>
          <stop offset="48%" stop-color="#0E2178"/>
          <stop offset="100%" stop-color="#1942C9"/>
        </linearGradient>
        <linearGradient id="w1" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stop-color="#0B1962" stop-opacity="0.9"/>
          <stop offset="48%" stop-color="#275DF8" stop-opacity="0.95"/>
          <stop offset="78%" stop-color="#6DA4FF" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#102CA8" stop-opacity="0.9"/>
        </linearGradient>
        <linearGradient id="w2" x1="0.1" y1="0.9" x2="0.9" y2="0.1">
          <stop offset="0%" stop-color="#040826" stop-opacity="0.95"/>
          <stop offset="52%" stop-color="#1B46DA" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#5B93FF" stop-opacity="0.38"/>
        </linearGradient>
        <radialGradient id="glow1" cx="72%" cy="28%" r="48%">
          <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.45"/>
          <stop offset="55%" stop-color="#1D4ED8" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#050B38" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="glow2" cx="24%" cy="80%" r="45%">
          <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#050B38" stop-opacity="0"/>
        </radialGradient>
        <filter id="blur"><feGaussianBlur stdDeviation="24"/></filter>
        <filter id="soft"><feGaussianBlur stdDeviation="8"/></filter>
      </defs>
      <rect width="1920" height="1080" fill="url(#bg)"/>
      <circle cx="1380" cy="280" r="720" fill="url(#glow1)"/>
      <circle cx="420" cy="880" r="680" fill="url(#glow2)"/>
      <path d="M-120,760 C280,520 560,210 1080,140 C1450,90 1760,180 2060,80 L2060,1180 L-120,1180 Z" fill="url(#w1)" filter="url(#blur)" opacity="0.85"/>
      <path d="M-80,980 C240,760 720,420 1280,340 C1580,295 1820,440 2040,260 L2040,1200 L-80,1200 Z" fill="url(#w2)" opacity="0.92"/>
      <path d="M-60,640 C420,420 820,40 1380,-40 C1620,-75 1820,10 2040,-20" fill="none" stroke="#93C5FD" stroke-width="6" stroke-opacity="0.45" filter="url(#soft)"/>
      <path d="M180,1120 C540,760 980,520 1560,410 C1760,372 1920,390 2060,320" fill="none" stroke="#BFDBFE" stroke-width="3" stroke-opacity="0.28" filter="url(#soft)"/>
      <ellipse cx="980" cy="180" rx="520" ry="180" fill="#93C5FD" opacity="0.16" filter="url(#blur)"/>
    `),
  },
  {
    id: 'sunset-amber-violet',
    name: 'Sunset Amber-Violet',
    subtitle: 'Warm tangerine into indigo dusk',
    accentHex: '#F59E0B',
    previewGradient: 'linear-gradient(135deg, #2D124D 0%, #9A3412 52%, #F59E0B 100%)',
    url: makeSilkSvg(`
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1E0C38"/>
          <stop offset="46%" stop-color="#581C5C"/>
          <stop offset="78%" stop-color="#B4461B"/>
          <stop offset="100%" stop-color="#E5891C"/>
        </linearGradient>
        <radialGradient id="sun" cx="76%" cy="34%" r="46%">
          <stop offset="0%" stop-color="#FCD34D" stop-opacity="0.62"/>
          <stop offset="45%" stop-color="#F97316" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#581C5C" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="vio" cx="18%" cy="76%" r="52%">
          <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.58"/>
          <stop offset="100%" stop-color="#1E0C38" stop-opacity="0"/>
        </radialGradient>
        <filter id="b"><feGaussianBlur stdDeviation="36"/></filter>
      </defs>
      <rect width="1920" height="1080" fill="url(#bg)"/>
      <circle cx="1450" cy="360" r="680" fill="url(#sun)"/>
      <circle cx="340" cy="820" r="720" fill="url(#vio)"/>
      <path d="M-100,820 C360,520 820,640 1320,380 C1620,220 1840,260 2060,120 L2060,1180 L-100,1180 Z" fill="#3B0D4F" opacity="0.55" filter="url(#b)"/>
      <path d="M-100,520 C380,260 940,360 1500,140" fill="none" stroke="#FDE68A" stroke-width="5" stroke-opacity="0.32" filter="url(#b)"/>
      <ellipse cx="1180" cy="860" rx="540" ry="220" fill="#FB923C" opacity="0.22" filter="url(#b)"/>
    `),
  },
  {
    id: 'aurora-emerald',
    name: 'Aurora Emerald',
    subtitle: 'Nordic teal & jade ribbon glow',
    accentHex: '#10B981',
    previewGradient: 'linear-gradient(135deg, #062124 0%, #0D5C54 50%, #34D399 100%)',
    url: makeSilkSvg(`
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#041518"/>
          <stop offset="50%" stop-color="#083B3E"/>
          <stop offset="100%" stop-color="#0F5F52"/>
        </linearGradient>
        <radialGradient id="a1" cx="30%" cy="32%" r="48%">
          <stop offset="0%" stop-color="#34D399" stop-opacity="0.48"/>
          <stop offset="58%" stop-color="#0D9488" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#041518" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="a2" cx="80%" cy="70%" r="48%">
          <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="#041518" stop-opacity="0"/>
        </radialGradient>
        <filter id="b"><feGaussianBlur stdDeviation="34"/></filter>
      </defs>
      <rect width="1920" height="1080" fill="url(#bg)"/>
      <circle cx="580" cy="340" r="680" fill="url(#a1)"/>
      <circle cx="1520" cy="760" r="650" fill="url(#a2)"/>
      <path d="M-120,680 C340,260 880,480 1440,220 C1720,90 1900,150 2060,40 L2060,520 C1600,660 1120,560 660,780 C280,960 40,940 -120,1040 Z" fill="#10B981" opacity="0.28" filter="url(#b)"/>
      <path d="M-80,940 C420,680 960,820 1560,560 C1780,465 1920,420 2060,360 L2060,1180 L-80,1180 Z" fill="#031114" opacity="0.65" filter="url(#b)"/>
    `),
  },
  {
    id: 'midnight-obsidian',
    name: 'Midnight Obsidian',
    subtitle: 'Architectural slate & steel sheen',
    accentHex: '#94A3B8',
    previewGradient: 'linear-gradient(135deg, #0A0C12 0%, #1B2130 55%, #374151 100%)',
    url: makeSilkSvg(`
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#07090F"/>
          <stop offset="52%" stop-color="#141926"/>
          <stop offset="100%" stop-color="#22293B"/>
        </linearGradient>
        <radialGradient id="s1" cx="72%" cy="22%" r="45%">
          <stop offset="0%" stop-color="#64748B" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#07090F" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="s2" cx="22%" cy="84%" r="46%">
          <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#07090F" stop-opacity="0"/>
        </radialGradient>
        <filter id="b"><feGaussianBlur stdDeviation="30"/></filter>
      </defs>
      <rect width="1920" height="1080" fill="url(#bg)"/>
      <circle cx="1380" cy="240" r="620" fill="url(#s1)"/>
      <circle cx="420" cy="900" r="650" fill="url(#s2)"/>
      <path d="M-100,820 C340,480 960,340 1620,160 L2060,40 L2060,1180 L-100,1180 Z" fill="#1E293B" opacity="0.45" filter="url(#b)"/>
      <path d="M-60,640 C420,420 1040,300 1980,60" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-opacity="0.18" filter="url(#b)"/>
    `),
  },
  {
    id: 'warm-golden-dusk',
    name: 'Warm Golden Dusk',
    subtitle: 'Espresso shadows & honey light',
    accentHex: '#FFB800',
    previewGradient: 'linear-gradient(135deg, #1E1712 0%, #573B1A 52%, #D9921E 100%)',
    url: makeSilkSvg(`
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#19130F"/>
          <stop offset="48%" stop-color="#3E2A17"/>
          <stop offset="100%" stop-color="#784C19"/>
        </linearGradient>
        <radialGradient id="g1" cx="70%" cy="32%" r="48%">
          <stop offset="0%" stop-color="#F5A623" stop-opacity="0.5"/>
          <stop offset="52%" stop-color="#B45309" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#19130F" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="g2" cx="25%" cy="78%" r="50%">
          <stop offset="0%" stop-color="#78350F" stop-opacity="0.42"/>
          <stop offset="100%" stop-color="#19130F" stop-opacity="0"/>
        </radialGradient>
        <filter id="b"><feGaussianBlur stdDeviation="32"/></filter>
      </defs>
      <rect width="1920" height="1080" fill="url(#bg)"/>
      <circle cx="1360" cy="340" r="680" fill="url(#g1)"/>
      <circle cx="480" cy="840" r="650" fill="url(#g2)"/>
      <path d="M-120,760 C340,460 880,540 1440,260 C1720,120 1900,150 2060,60 L2060,1180 L-120,1180 Z" fill="#1A1410" opacity="0.6" filter="url(#b)"/>
      <path d="M-80,580 C440,380 960,420 1620,120" fill="none" stroke="#FCD34D" stroke-width="4" stroke-opacity="0.24" filter="url(#b)"/>
    `),
  },
];
