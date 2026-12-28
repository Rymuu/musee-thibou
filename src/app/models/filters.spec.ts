import { Filters, filterExhibits } from './filters';
import { Artwork, Exhibit, Fish } from './museum';

const NONE: Filters = {
  query: '',
  location: null,
  shadowSize: null,
  monthFrom: null,
  monthTo: null,
  sort: 'name',
};

const fish = (name: string, changes: Partial<Fish> = {}): Fish => ({
  id: `fish:${name}`,
  wing: 'fish',
  name,
  englishName: name,
  imageUrl: '',
  renderUrl: '',
  sellPrice: 100,
  number: 1,
  catchphrase: '',
  rarity: null,
  hours: { north: '', south: '' },
  months: { north: [], south: [] },
  location: 'Sea',
  shadowSize: 'Small',
  ...changes,
});

const names = (exhibits: Exhibit[], filters: Partial<Filters>, hemisphere = 'north' as const) =>
  filterExhibits(exhibits, { ...NONE, ...filters }, hemisphere).map((exhibit) => exhibit.name);

describe('filterExhibits', () => {
  it('cherche sans tenir compte des majuscules, des accents ni de l’ordre des mots', () => {
    const art = { wing: 'art', name: 'Statuette', artist: '', realTitle: 'Jōmon' } as Artwork;
    const all = [
      fish('Grand requin blanc', { englishName: 'Great white shark' }),
      fish('Cœlacanthe'),
      art,
    ];

    expect(names(all, { query: 'REQUIN grand' })).toEqual(['Grand requin blanc']);
    expect(names(all, { query: 'shark' })).toEqual(['Grand requin blanc']);
    expect(names(all, { query: 'coelacanthe' })).toEqual(['Cœlacanthe']);
    expect(names(all, { query: 'jomon' })).toEqual(['Statuette']);
  });

  it('range les variantes d’un lieu avec le lieu principal', () => {
    const all = [
      fish('Char', { location: 'River (clifftop)' }),
      fish('Dace', { location: 'River' }),
      fish('Tuna'),
    ];
    expect(names(all, { location: 'River' })).toEqual(['Char', 'Dace']);
  });

  it('filtre par mois, y compris à cheval sur deux années', () => {
    const all = [
      fish('Hiver', { months: { north: [1, 2], south: [7, 8] } }),
      fish('Été', { months: { north: [7, 8], south: [1, 2] } }),
    ];
    expect(names(all, { monthFrom: 6, monthTo: 9 })).toEqual(['Été']);
    expect(names(all, { monthFrom: 11, monthTo: 2 })).toEqual(['Hiver']);
    expect(
      filterExhibits(all, { ...NONE, monthFrom: 6, monthTo: 9 }, 'south').map((one) => one.name),
    ).toEqual(['Hiver']);
  });

  it('met les valeurs inconnues à la fin, dans les deux sens', () => {
    const all = [
      fish('Inconnu', { sellPrice: null }),
      fish('Cher', { sellPrice: 900, rarity: 'Common' }),
      fish('Modeste', { sellPrice: 10, rarity: 'Very rare' }),
    ];
    expect(names(all, { sort: 'price-desc' })).toEqual(['Cher', 'Modeste', 'Inconnu']);
    expect(names(all, { sort: 'price-asc' })).toEqual(['Modeste', 'Cher', 'Inconnu']);
    expect(names(all, { sort: 'rarity' })).toEqual(['Modeste', 'Cher', 'Inconnu']);
  });
});
