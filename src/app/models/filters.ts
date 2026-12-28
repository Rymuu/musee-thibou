// Les règles de recherche, de filtre et de tri. De simples fonctions, sans rien d'Angular :
// on peut les lire et les tester sans afficher de page.

import { Exhibit, Hemisphere, RARITIES, ShadowSize, Wing } from './museum';

export type Sort = 'name' | 'price-desc' | 'price-asc' | 'rarity' | 'number';

/** `null` = le visiteur n'a rien choisi. */
export interface Filters {
  query: string;
  location: string | null;
  shadowSize: ShadowSize | null;
  /** De 1 (janvier) à 12 (décembre). */
  monthFrom: number | null;
  monthTo: number | null;
  sort: Sort;
}

export const SORTS: { value: Sort; label: string; wings: Wing[] }[] = [
  { value: 'name', label: 'Nom, de A à Z', wings: ['fish', 'bug', 'sea', 'fossil', 'art'] },
  { value: 'price-desc', label: 'Les plus chers', wings: ['fish', 'bug', 'sea', 'fossil'] },
  { value: 'price-asc', label: 'Les moins chers', wings: ['fish', 'bug', 'sea', 'fossil'] },
  { value: 'rarity', label: 'Les plus rares', wings: ['fish', 'bug'] },
  { value: 'number', label: 'Numéro d’encyclopédie', wings: ['fish', 'bug', 'sea'] },
];

export function filterExhibits(
  exhibits: Exhibit[],
  filters: Filters,
  hemisphere: Hemisphere,
): Exhibit[] {
  return exhibits
    .filter(
      (exhibit) =>
        matchesQuery(exhibit, filters.query) &&
        matchesLocation(exhibit, filters.location) &&
        matchesShadow(exhibit, filters.shadowSize) &&
        matchesMonths(exhibit, filters, hemisphere),
    )
    .sort(COMPARE[filters.sort]);
}

/** Cherche dans le nom français ou anglais, mais aussi dans l'artiste, le titre réel ou le squelette. */
export function matchesQuery(exhibit: Exhibit, query: string): boolean {
  const texts = [exhibit.name, exhibit.englishName];
  if (exhibit.wing === 'art') {
    texts.push(exhibit.artist, exhibit.realTitle);
  }
  if (exhibit.wing === 'fossil') {
    texts.push(exhibit.group ?? '');
  }
  const haystack = simplify(texts.join(' '));
  // Tous les mots doivent y être, dans n'importe quel ordre.
  return simplify(query)
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

function matchesLocation(exhibit: Exhibit, wanted: string | null): boolean {
  return wanted === null || ('location' in exhibit && isKindOf(exhibit.location, wanted));
}

function matchesShadow(exhibit: Exhibit, wanted: ShadowSize | null): boolean {
  return wanted === null || ('shadowSize' in exhibit && isKindOf(exhibit.shadowSize, wanted));
}

/** Présent au moins un mois de la période. De novembre à février, on passe par le Nouvel An. */
function matchesMonths(exhibit: Exhibit, filters: Filters, hemisphere: Hemisphere): boolean {
  if (filters.monthFrom === null && filters.monthTo === null) {
    return true;
  }
  if (!('months' in exhibit)) {
    return false;
  }
  const from = filters.monthFrom ?? 1;
  const to = filters.monthTo ?? 12;
  return exhibit.months[hemisphere].some((month) =>
    from <= to ? month >= from && month <= to : month >= from || month <= to,
  );
}

/** "River (clifftop)" est une sorte de "River" : choisir la rivière doit montrer les deux. */
export function isKindOf(value: string | null, wanted: string): boolean {
  return value === wanted || (value?.startsWith(`${wanted} (`) ?? false);
}

/** Sans majuscules ni accents : "tetard" trouve "Têtard", et "coelacanthe" "Cœlacanthe". */
function simplify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replaceAll('œ', 'oe')
    .replaceAll('’', "'")
    .trim();
}

const byName = (a: Exhibit, b: Exhibit) => a.name.localeCompare(b.name, 'fr');

/** Trie sur un nombre ; les valeurs inconnues vont toujours à la fin, puis on départage au nom. */
function byNumber(read: (exhibit: Exhibit) => number | null, direction: 1 | -1) {
  return (a: Exhibit, b: Exhibit) => {
    const [left, right] = [read(a), read(b)];
    if (left === null || right === null) {
      return Number(left === null) - Number(right === null) || byName(a, b);
    }
    return (left - right) * direction || byName(a, b);
  };
}

const COMPARE: Record<Sort, (a: Exhibit, b: Exhibit) => number> = {
  name: byName,
  'price-desc': byNumber((exhibit) => exhibit.sellPrice, -1),
  'price-asc': byNumber((exhibit) => exhibit.sellPrice, 1),
  rarity: byNumber(
    (exhibit) => ('rarity' in exhibit && exhibit.rarity ? RARITIES.indexOf(exhibit.rarity) : null),
    -1,
  ),
  number: byNumber((exhibit) => ('number' in exhibit ? exhibit.number : null), 1),
};
