import { Exhibit, Fish, Hemisphere } from './museum';
import { groupBySeason } from './seasons';

const fish = (name: string, months: number[]) =>
  ({ wing: 'fish', name, months: { north: months, south: months } }) as unknown as Fish;

const groups = (exhibits: Exhibit[], month: number, hemisphere: Hemisphere = 'north') =>
  groupBySeason(exhibits, hemisphere, month).map(
    ({ title, pieces }) => `${title} : ${pieces.map((piece) => piece.name).join(', ')}`,
  );

describe('groupBySeason', () => {
  const winter = fish('hiver', [12, 1, 2]);
  const late = fish('février', [2]);
  const spring = fish('printemps', [3, 4]);
  const summer = fish('été', [7, 8]);
  const autumn = fish('automne', [9]);

  it('met le mois en cours en premier, puis les saisons dans l’ordre où elles reviennent', () => {
    expect(groups([autumn, summer, spring, late, winter], 12)).toEqual([
      'En ce moment, en décembre : hiver',
      'Plus tard cette saison : février',
      'Reviennent au printemps : printemps',
      'Reviennent en été : été',
      'Reviennent en automne : automne',
    ]);
  });

  it('inverse les saisons au sud', () => {
    expect(groups([summer], 12, 'south')).toEqual(['Reviennent en hiver : été']);
  });

  it('garde pour la fin ce qui vient de partir', () => {
    expect(groups([fish('décembre', [12]), autumn], 1)).toEqual([
      'Reviennent en automne : automne',
      'Reviennent dans un an : décembre',
    ]);
  });

  it('ne donne pas de titre aux pièces sans saison', () => {
    expect(groups([{ wing: 'fossil', name: 'Ambre' } as Exhibit], 12)).toEqual([' : Ambre']);
  });
});
