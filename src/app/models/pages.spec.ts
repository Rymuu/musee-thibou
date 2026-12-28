import { Exhibit } from './museum';
import { isSameList, pageOf } from './pages';

const pieces = (prefix: string, count: number) =>
  Array.from({ length: count }, (_, index) => ({ id: `${prefix}${index}` }) as Exhibit);

describe('pageOf', () => {
  const groups = [
    { title: 'Maintenant', pieces: pieces('a', 30) },
    { title: 'Plus tard', pieces: pieces('b', 5) },
  ];
  const summary = (page: number) =>
    pageOf(groups, page).map((group) => [
      group.title,
      group.pieces.length,
      group.total,
      group.continued,
    ]);

  it('coupe un groupe trop long et le poursuit à la page suivante', () => {
    expect(summary(0)).toEqual([['Maintenant', 24, 30, false]]);
    expect(summary(1)).toEqual([
      ['Maintenant', 6, 30, true],
      ['Plus tard', 5, 5, false],
    ]);
  });
});

describe('isSameList', () => {
  const list = pieces('a', 4);

  it('accepte une pièce en moins, mais pas un autre ordre ni une autre recherche', () => {
    expect(isSameList(list, [...list])).toBe(true);
    expect(isSameList(list, list.slice(1))).toBe(true);
    expect(isSameList(list, [...list].reverse())).toBe(false);
    expect(isSameList(list, list.slice(2))).toBe(false);
  });
});
