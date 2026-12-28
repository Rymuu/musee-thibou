import { Exhibit } from './museum';
import { SeasonGroup } from './seasons';

export const PAGE_SIZE = 24;

export interface PageGroup extends SeasonGroup {
  /** Nombre de pièces du groupe, toutes pages confondues. */
  total: number;
  /** Le groupe a commencé sur une page précédente. */
  continued: boolean;
}

/** Les groupes d'une page (à partir de 0). Un groupe trop long se poursuit sur la page suivante. */
export function pageOf(groups: SeasonGroup[], page: number): PageGroup[] {
  const first = page * PAGE_SIZE;
  let before = 0;
  return groups
    .map(({ title, pieces }) => {
      const start = Math.max(0, first - before);
      const end = Math.max(0, first + PAGE_SIZE - before);
      before += pieces.length;
      return {
        title,
        pieces: pieces.slice(start, end),
        total: pieces.length,
        continued: start > 0,
      };
    })
    .filter((group) => group.pieces.length > 0);
}

/** Vrai si la liste est la même, à une pièce près : celle qu'on vient de cocher ou décocher. */
export function isSameList(before: Exhibit[], after: Exhibit[]): boolean {
  if (after.length < before.length - 1) {
    return false;
  }
  const kept = new Set(after.map((exhibit) => exhibit.id));
  const remaining = before.filter((exhibit) => kept.has(exhibit.id));
  return (
    remaining.length === after.length &&
    remaining.every((exhibit, index) => exhibit.id === after[index].id)
  );
}
