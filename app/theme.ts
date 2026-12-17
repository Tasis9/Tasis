export const theme = {
  brand: {
    name: 'Tasis',
    suffix: 'Europe',
    tagline: { nl: 'Zie wat morgen groeit.', en: 'See what grows tomorrow.' },
  },

  colors: {
    accent: '#10b981',
    accentDark: '#059669',
    accentGradient: 'linear-gradient(135deg, #10b981 0%, #0d9488 100%)',
    brandBlue: '#0284c7',
    gold: '#c9a227',
    goldLight: '#d4af37',
  },

  radius: {
    card: '1rem',
    button: '0.75rem',
    pill: '999px',
  },

  shadow: {
    card: '0 10px 30px -12px rgba(15, 23, 42, 0.15)',
    cardHover: '0 20px 40px -15px rgba(15, 23, 42, 0.25)',
    button: '0 8px 20px -8px rgba(16, 185, 129, 0.55)',
  },

  score: {
    high: { min: 75, label: 'Sterk', color: '#10b981' },
    mid: { min: 50, label: 'Gemiddeld', color: '#f59e0b' },
    low: { min: 0, label: 'Zwak', color: '#94a3b8' },
  },

  phase: {
    emerging: { nl: 'Ontstaan', en: 'Emerging', color: '#0ea5e9' },
    early: { nl: 'Vroege groei', en: 'Early growth', color: '#10b981' },
    growing: { nl: 'Groeiend', en: 'Growing', color: '#059669' },
    saturated: { nl: 'Verzadigd', en: 'Saturated', color: '#f59e0b' },
  },

  type: {
    h1: 'text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]',
    h2: 'text-2xl font-bold tracking-tight',
    h3: 'text-lg font-semibold',
    body: 'text-base leading-relaxed',
    small: 'text-sm',
    label: 'text-xs font-semibold uppercase tracking-wide',
  },

  layout: {
    shell: 'mx-auto w-full max-w-5xl px-6',
    section: 'mt-20',
  },
};

export function scoreTier(score: number) {
  if (score >= theme.score.high.min) return theme.score.high;
  if (score >= theme.score.mid.min) return theme.score.mid;
  return theme.score.low;
}

export function phaseMeta(key: keyof typeof theme.phase) {
  return theme.phase[key];
}
