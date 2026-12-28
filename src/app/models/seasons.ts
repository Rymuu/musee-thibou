// Range les pièces selon la saison : d'abord ce qu'on peut trouver ce mois-ci, puis ce qui revient bientôt.

import { MONTH_NAMES } from './french';
import { Exhibit, Hemisphere } from './museum';

export interface SeasonGroup {
  /** Vide pour les fossiles et les œuvres : ils n'ont pas de saison. */
  title: string;
  pieces: Exhibit[];
}

const RETURNS = [
  'Reviennent en hiver',
  'Reviennent au printemps',
  'Reviennent en été',
  'Reviennent en automne',
];

/** `month` va de 1 (janvier) à 12 (décembre). L'ordre des pièces est gardé dans chaque groupe. */
export function groupBySeason(
  exhibits: Exhibit[],
  hemisphere: Hemisphere,
  month: number,
): SeasonGroup[] {
  // La clé est l'ordre d'affichage : -1 = maintenant, 0 = plus tard cette saison, 1 = la suivante…
  const groups = new Map<number, Exhibit[]>();
  for (const exhibit of exhibits) {
    const key = seasonsBefore(exhibit, hemisphere, month);
    groups.set(key, [...(groups.get(key) ?? []), exhibit]);
  }
  return [...groups]
    .sort(([a], [b]) => a - b)
    .map(([key, pieces]) => ({ title: titleOf(key, hemisphere, month), pieces }));
}

const NOW = -1;
const NO_SEASON = Infinity;

/** Combien de changements de saison avant de revoir cette pièce. */
function seasonsBefore(exhibit: Exhibit, hemisphere: Hemisphere, month: number): number {
  const months = 'months' in exhibit ? exhibit.months[hemisphere] : [];
  if (months.length === 0) {
    return NO_SEASON;
  }
  const waits = months.map((present) => (present - month + 12) % 12);
  const wait = Math.min(...waits);
  // Une saison dure trois mois et commence en décembre, mars, juin ou septembre.
  return wait === 0 ? NOW : Math.floor(((month % 3) + wait) / 3);
}

function titleOf(key: number, hemisphere: Hemisphere, month: number): string {
  if (key === NO_SEASON) {
    return '';
  }
  if (key === NOW) {
    return `En ce moment, en ${MONTH_NAMES[month - 1].toLowerCase()}`;
  }
  if (key === 0) {
    return 'Plus tard cette saison';
  }
  if (key === 4) {
    return 'Reviennent dans un an';
  }
  // Au sud, les saisons sont inversées : l'hiver tombe en juin.
  const current = Math.floor((month % 12) / 3) + (hemisphere === 'south' ? 2 : 0);
  return RETURNS[(current + key) % 4];
}
