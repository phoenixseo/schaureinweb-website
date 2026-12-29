/** Farbe und Icon je Branche (Slugs aus src/content/branchen). */
export interface BranchUi {
  icon: string;
  /** Kachel: Hintergrund + Text + Ring in Tailwind-Klassen */
  tile: string;
  /** Chip fuer Karten */
  chip: string;
  /** Akzentfarbe fuer Ueberschriften/Icons */
  text: string;
}

const fallback: BranchUi = {
  icon: 'grid',
  tile: 'bg-slate-100 text-slate-700 ring-slate-200',
  chip: 'bg-slate-50 text-slate-700 ring-slate-200',
  text: 'text-slate-700',
};

export const branchUi: Record<string, BranchUi> = {
  'gastronomie-lebensmittel': {
    icon: 'utensils',
    tile: 'bg-amber-50 text-amber-700 ring-amber-200',
    chip: 'bg-amber-50 text-amber-800 ring-amber-200',
    text: 'text-amber-700',
  },
  'dienstleistungen': {
    icon: 'briefcase',
    tile: 'bg-blue-50 text-blue-700 ring-blue-200',
    chip: 'bg-blue-50 text-blue-800 ring-blue-200',
    text: 'text-blue-700',
  },
  'handwerk-industrie': {
    icon: 'hammer',
    tile: 'bg-slate-100 text-slate-700 ring-slate-300',
    chip: 'bg-slate-100 text-slate-800 ring-slate-300',
    text: 'text-slate-700',
  },
  'freizeit-bildung': {
    icon: 'cap',
    tile: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    chip: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
    text: 'text-emerald-700',
  },
  'recht-finanzen': {
    icon: 'scale',
    tile: 'bg-violet-50 text-violet-700 ring-violet-200',
    chip: 'bg-violet-50 text-violet-800 ring-violet-200',
    text: 'text-violet-700',
  },
  'einkaufen': {
    icon: 'bag',
    tile: 'bg-rose-50 text-rose-700 ring-rose-200',
    chip: 'bg-rose-50 text-rose-800 ring-rose-200',
    text: 'text-rose-700',
  },
};

export function getBranchUi(slug: string): BranchUi {
  return branchUi[slug] ?? fallback;
}
