export const theme = {
  brand: {
    name: 'Tasis',
    suffix: 'Europe',
    tagline: { nl: 'Van trend naar verdienmodel.', en: 'From trend to business model.' },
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

  // Vier fases, gelijk aan de PhaseBar
  phase: {
    front: { nl: 'Koploper', en: 'Front runner', color: '#0284c7' },
    early: { nl: 'Nu instappen', en: 'Enter now', color: '#10b981' },
    growing: { nl: 'Volop kans', en: 'Wide open', color: '#f59e0b' },
    saturated: { nl: 'Te laat voor instap', en: 'Too late to enter', color: '#ef4444' },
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

// Tailwind-klassen voor de fasekleur in het cijferblok
export function phaseColor(phase: string): string {
  switch (phase) {
    case 'front':
      return 'text-sky-600 dark:text-sky-400';
    case 'early':
      return 'text-emerald-600 dark:text-emerald-400';
    case 'growing':
      return 'text-amber-600 dark:text-amber-400';
    case 'saturated':
      return 'text-rose-600 dark:text-rose-400';
    default:
      return 'text-slate-600 dark:text-slate-400';
  }
}

export function phaseLabel(phase: string, nl: boolean): string {
  const key = (phase in theme.phase ? phase : 'early') as keyof typeof theme.phase;
  return nl ? theme.phase[key].nl : theme.phase[key].en;
}

export function catLabel(name: string): string {
  const map: Record<string, string> = {
    Creators: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    Technologie: 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
    'E-commerce': 'bg-violet-500/10 text-violet-700 dark:text-violet-300',
    Duurzaamheid: 'bg-teal-500/10 text-teal-700 dark:text-teal-300',
    Wellness: 'bg-rose-500/10 text-rose-700 dark:text-rose-300',
    Automatisering: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
  };
  return map[name] || 'bg-slate-500/10 text-slate-700 dark:text-slate-300';
}

// --- Abonnement per trend, automatisch berekend uit fase, score en bronnen ---

export type Plan = 'free' | 'starter' | 'starterPlus' | 'pro';

export function planFor(score: number, phase: string, sources = 1): Plan {
  // De fase weegt het zwaarst: vroeg instappen betekent meer kans op geld.
  const phaseWeight =
    phase === 'front' ? 3 : phase === 'early' ? 3 : phase === 'growing' ? 2 : 1;

  // Score als tweede factor.
  const scorePart = score >= 90 ? 3 : score >= 85 ? 2 : score >= 80 ? 1 : 0;

  // Bewijs: meerdere bronnen maken een kans geloofwaardiger.
  const proof = sources >= 3 ? 1 : 0;

  const total = phaseWeight * 2 + scorePart + proof;

  if (total >= 9) return 'pro';
  if (total >= 6) return 'starterPlus';
  if (total >= 4) return 'starter';
  return 'free';
}

export const planLabel: Record<Plan, { nl: string; en: string }> = {
  free: { nl: 'Gratis', en: 'Free' },
  starter: { nl: 'Starter', en: 'Starter' },
  starterPlus: { nl: 'Starter Plus', en: 'Starter Plus' },
  pro: { nl: 'Pro', en: 'Pro' },
};

// Wat je per niveau krijgt, zodat Gratis niet hetzelfde lijkt als de rest
export const planNote: Record<Plan, { nl: string; en: string }> = {
  free: { nl: 'Volledige trend, gratis', en: 'Full trend, free' },
  starter: { nl: 'Inclusief verdienmodel en stappenplan', en: 'Includes the money model and playbook' },
  starterPlus: { nl: 'Inclusief tools en kosten per tool', en: 'Includes tools and what each costs' },
  pro: { nl: 'Inclusief bronnen, cijfers en volledige analyse', en: 'Includes sources, numbers and full analysis' },
};

// Oplopende reeks: grijs, grijs, groen, goud
export const planClass: Record<Plan, string> = {
  free: 'rounded bg-slate-500/15 px-2 py-1 text-xs font-semibold text-slate-600 dark:text-slate-300',
  starter: 'rounded bg-slate-500/15 px-2 py-1 text-xs font-semibold text-slate-600 dark:text-slate-300',
  starterPlus: 'rounded bg-emerald-500/15 px-2 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300',
  pro: 'rounded border border-amber-500/50 bg-amber-500/10 px-2 py-1 text-xs font-semibold tracking-wide text-amber-700 dark:border-amber-400/60 dark:text-amber-300',
};

// --- Affiliate-links op één plek ---
// Zolang deze lijst leeg is, werken je gewone links. Zodra een programma is
// goedgekeurd zet je hier één regel bij, en dan gaat elke link naar die tool
// op de hele site automatisch via jouw affiliate-link.

const affiliate: Record<string, string> = {
  // 'https://www.canva.com/': 'https://partner.canva.com/jouw-id',
  // 'https://www.capcut.com/': 'https://jouw-affiliate-link',
};

export function toolUrl(url: string): string {
  return affiliate[url] || url;
}
