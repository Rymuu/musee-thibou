// Traduction « ligne brute de l'API » -> « modèle typé ».
// Uniquement des fonctions pures : ni HTTP, ni Angular.

import { frenchYear } from '../models/french';
import { ART_TITLES, ARTIST_NAMES, FRENCH_NAMES, SKELETON_NAMES } from '../models/french-names';
import {
  Artwork,
  Bug,
  Exhibit,
  Fish,
  Fossil,
  Hemisphere,
  RARITIES,
  SeaCreature,
  SHADOW_SIZES,
  Wing,
} from '../models/museum';

/** Une ligne telle que l'API la renvoie : tout est du texte, même les nombres. */
export type CargoRow = Record<string, string>;

const MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const CREATURE_FIELDS = [
  'name',
  'number',
  'image_url',
  'render_url',
  'catchphrase',
  'rarity',
  'sell_nook',
  'time',
  'time_n_availability',
  'time_s_availability',
  'time2',
  'time2_n_availability',
  'time2_s_availability',
  ...MONTHS.map((month) => `n_m${month}`),
  ...MONTHS.map((month) => `s_m${month}`),
];

interface WingSource {
  table: string;
  fields: string[];
  toExhibit: (row: CargoRow) => Exhibit;
}

/** Pour chaque aile : où lire les données, et comment les traduire. */
export const WING_SOURCES: Record<Wing, WingSource> = {
  fish: {
    table: 'nh_fish',
    fields: [...CREATURE_FIELDS, 'location', 'shadow_size'],
    toExhibit: toFish,
  },
  bug: {
    table: 'nh_bug',
    fields: [...CREATURE_FIELDS, 'location', 'weather'],
    toExhibit: toBug,
  },
  sea: {
    table: 'nh_sea_creature',
    fields: [...CREATURE_FIELDS, 'shadow_size', 'shadow_movement'],
    toExhibit: toSeaCreature,
  },
  fossil: {
    table: 'nh_fossil',
    fields: ['name', 'image_url', 'fossil_group', 'sell'],
    toExhibit: toFossil,
  },
  art: {
    table: 'nh_art',
    fields: [
      'name',
      'image_url',
      'sell',
      'art_name',
      'author',
      'year',
      'art_style',
      'art_type',
      'description',
      'buy_price',
      'has_fake',
      'fake_image_url',
      'texture_url',
      'fake_texture_url',
      'authenticity',
    ],
    toExhibit: toArtwork,
  },
};

function toFish(row: CargoRow): Fish {
  return {
    ...toCreature(row, 'fish'),
    wing: 'fish',
    location: text(row, 'location'),
    shadowSize: oneOf(SHADOW_SIZES, text(row, 'shadow_size')),
  };
}

function toBug(row: CargoRow): Bug {
  return {
    ...toCreature(row, 'bug'),
    wing: 'bug',
    location: text(row, 'location'),
    weather: text(row, 'weather'),
  };
}

function toSeaCreature(row: CargoRow): SeaCreature {
  return {
    ...toCreature(row, 'sea'),
    wing: 'sea',
    shadowSize: oneOf(SHADOW_SIZES, text(row, 'shadow_size')),
    shadowMovement: text(row, 'shadow_movement'),
  };
}

function toFossil(row: CargoRow): Fossil {
  return {
    ...toBase(row, 'fossil', 'sell'),
    wing: 'fossil',
    group: translated(SKELETON_NAMES, text(row, 'fossil_group')) || null,
  };
}

function toArtwork(row: CargoRow): Artwork {
  return {
    ...toBase(row, 'art', 'sell'),
    wing: 'art',
    realTitle: ART_TITLES[text(row, 'name')] ?? text(row, 'art_name'),
    artist: translated(ARTIST_NAMES, text(row, 'author')),
    year: frenchYear(text(row, 'year')),
    medium: text(row, 'art_style'),
    artType: text(row, 'art_type'),
    description: text(row, 'description'),
    buyPrice: numberOrNull(row, 'buy_price'),
    hasFake: flag(row, 'has_fake'),
    // Seuls les tableaux ont une grande image ; pour les statues, on garde l'icône.
    renderUrl: text(row, 'texture_url') || text(row, 'image_url'),
    fakeRenderUrl: text(row, 'fake_texture_url') || text(row, 'fake_image_url') || null,
    authenticity: text(row, 'authenticity'),
  };
}

function toCreature(row: CargoRow, wing: Wing) {
  return {
    ...toBase(row, wing, 'sell_nook'),
    number: numberOrNull(row, 'number'),
    renderUrl: text(row, 'render_url'),
    catchphrase: text(row, 'catchphrase'),
    rarity: oneOf(RARITIES, text(row, 'rarity')),
    hours: { north: hours(row, 'north'), south: hours(row, 'south') },
    months: { north: months(row, 'north'), south: months(row, 'south') },
  };
}

function toBase(row: CargoRow, wing: Wing, priceField: string) {
  const englishName = text(row, 'name');
  const name = translated(FRENCH_NAMES[wing], englishName);
  return {
    id: `${wing}:${englishName}`,
    name: capitalize(name),
    // L'API mélange "Anchovy" et "ant" : on met toujours une majuscule.
    englishName: capitalize(englishName),
    imageUrl: text(row, 'image_url'),
    sellPrice: numberOrNull(row, priceField),
  };
}

/** Un mot absent du dictionnaire reste en anglais, plutôt que de disparaître. */
function translated(names: Record<string, string>, value: string): string {
  return names[value] ?? value;
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

// --- Lecture d'un champ ---

/** On demande "sell_nook", mais l'API répond avec la clé "sell nook". */
function text(row: CargoRow, field: string): string {
  return (row[field.replaceAll('_', ' ')] ?? '').trim();
}

function numberOrNull(row: CargoRow, field: string): number | null {
  const value = text(row, field);
  // Number('') vaut 0 : sans ce test, un prix inconnu deviendrait « gratuit ».
  return value === '' || Number.isNaN(Number(value)) ? null : Number(value);
}

/** Attention : "0" est un texte non vide, donc « vrai » en JavaScript. */
function flag(row: CargoRow, field: string): boolean {
  return text(row, field) === '1';
}

/** Retrouve la valeur dans la liste sans tenir compte des majuscules ("Very Common"). */
function oneOf<T extends string>(allowed: readonly T[], value: string): T | null {
  return allowed.find((item) => item.toLowerCase() === value.toLowerCase()) ?? null;
}

function months(row: CargoRow, hemisphere: Hemisphere): number[] {
  const prefix = hemisphere === 'north' ? 'n' : 's';
  return MONTHS.filter((month) => flag(row, `${prefix}_m${month}`));
}

function hours(row: CargoRow, hemisphere: Hemisphere): string {
  const first = text(row, 'time');
  const second = text(row, 'time2');
  if (!second) {
    return first;
  }
  const suffix = hemisphere === 'north' ? 'n_availability' : 's_availability';
  return `${first} (${text(row, `time_${suffix}`)}), ${second} (${text(row, `time2_${suffix}`)})`;
}
