// L'API répond en anglais : ici, on prépare les textes affichés au visiteur.

import { Exhibit, Hemisphere, RARITIES, Rarity, ShadowSize } from './museum';

const RARITY_LABELS: Record<Rarity, string> = {
  'Very common': 'Très commun',
  Common: 'Commun',
  Uncommon: 'Peu commun',
  Rare: 'Rare',
  'Very rare': 'Très rare',
};

const SHADOW_LABELS: Record<ShadowSize, string> = {
  Tiny: 'Minuscule',
  Small: 'Petite',
  Medium: 'Moyenne',
  Large: 'Grande',
  'Very large': 'Très grande',
  'Very large (finned)': 'Très grande, avec aileron',
  Huge: 'Énorme',
  Long: 'Longue',
};

const WEATHER_LABELS: Record<string, string> = {
  'Any weather': 'Tous les temps',
  'Any except rain': 'Sauf sous la pluie',
  'Rain only': 'Seulement sous la pluie',
};

const SPEED_LABELS: Record<string, string> = {
  Stationary: 'Immobile',
  'Very slow': 'Très lente',
  Slow: 'Lente',
  Medium: 'Moyenne',
  Fast: 'Rapide',
  'Very fast': 'Très rapide',
};

const LOCATION_LABELS: Record<string, string> = {
  Sea: 'Mer',
  'Sea (raining)': 'Mer, sous la pluie',
  River: 'Rivière',
  'River (clifftop)': 'Rivière, sur les falaises',
  'River (mouth)': 'Embouchure',
  Pier: 'Ponton',
  Pond: 'Étang',
  Flying: 'En vol',
  'Flying near flowers': 'Autour des fleurs',
  'Flying near blue, purple, and black flowers': 'Autour des fleurs bleues, violettes et noires',
  'Flying near water': 'Près de l’eau',
  'Flying near light sources': 'Près des lumières',
  'Flying near trash or rotten turnips': 'Près des déchets et navets pourris',
  'On/near spoiled turnips/candy/lollipops': 'Navets pourris, bonbons et sucettes',
  'On flowers': 'Sur les fleurs',
  'On white flowers': 'Sur les fleurs blanches',
  'On the ground': 'Au sol',
  Underground: 'Sous terre',
  'On trees (any kind)': 'Sur tous les arbres',
  'On trees (hardwood and cedar)': 'Sur les feuillus et les cèdres',
  'On palm trees': 'Sur les palmiers',
  'On tree stumps': 'Sur les souches',
  'Shaking trees': 'En secouant les arbres',
  'Shaking trees (hardwood and cedar)': 'En secouant feuillus et cèdres',
  'Shaking non-fruit hardwood trees or cedar trees': 'En secouant feuillus sans fruits et cèdres',
  'Disguised under trees': 'Déguisé, sous les arbres',
  'Disguised on shoreline': 'Déguisé, sur le rivage',
  'From hitting rocks': 'En frappant les rochers',
  'On rocks and bushes': 'Sur les rochers et buissons',
  'On beach rocks': 'Sur les rochers de la plage',
  'On rivers and ponds': 'Sur les rivières et étangs',
  'Pushing snowballs': 'Derrière les boules de neige',
  'On villagers': 'Sur les habitants',
};

const MONTH_LABELS: Record<string, string> = {
  Jan: 'janv.',
  Feb: 'févr.',
  Mar: 'mars',
  Apr: 'avr.',
  May: 'mai',
  Jun: 'juin',
  Jul: 'juil.',
  Aug: 'août',
  Sep: 'sept.',
  Oct: 'oct.',
  Nov: 'nov.',
  Dec: 'déc.',
};

export const MONTH_NAMES = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre',
];

/** "4 PM – 9 AM" devient "16 h – 9 h". */
export function frenchHours(hours: string): string {
  return hours
    .replaceAll('All day', 'Toute la journée')
    .replace(/(\d+) (AM|PM)/g, (_, hour: string, half: string) => {
      // 12 AM = minuit (0 h) et 12 PM = midi (12 h).
      return `${(Number(hour) % 12) + (half === 'PM' ? 12 : 0)} h`;
    })
    .replace(/\s*[&;]\s*/g, ' et ')
    .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, (month) => {
      return MONTH_LABELS[month];
    });
}

/** "circa 130 BCE" -> "vers 130 av. J.-C.", "18th century" -> "XVIIIe siècle" */
export function frenchYear(year: string): string {
  return year
    .replace(/circa/i, 'vers')
    .replace(
      /(\d+)(?:st|nd|rd|th) century/,
      (_, century: string) => `${CENTURIES[century] ?? century}e siècle`,
    )
    .replace(' BCE', ' av. J.-C.')
    .replace(' CE', '');
}

const CENTURIES: Record<string, string> = { 2: 'II', 5: 'V', 17: 'XVII', 18: 'XVIII' };

export function locationLabel(location: string): string {
  return LOCATION_LABELS[location] ?? location;
}

export function shadowLabel(size: ShadowSize): string {
  return SHADOW_LABELS[size];
}

/** Une ligne d'une fiche. `value` à `null` : l'API ne connaît pas l'information. */
export interface Fact {
  label: string;
  value: string | null;
  /** Fichier d'une petite image, dans public/images/icones. */
  icon?: string;
  /** La rareté, de 1 (très commun) à 5 (très rare). */
  stars?: number;
}

/** Ce qu'une fiche raconte, selon l'aile de la pièce. */
export function factsOf(exhibit: Exhibit, hemisphere: Hemisphere): Fact[] {
  switch (exhibit.wing) {
    case 'fish':
      return [
        { icon: 'lieu.webp', label: 'Lieu', value: translate(LOCATION_LABELS, exhibit.location) },
        {
          icon: 'ombre-poisson.webp',
          label: 'Ombre',
          value: exhibit.shadowSize && SHADOW_LABELS[exhibit.shadowSize],
        },
        {
          icon: 'heures.webp',
          label: 'Heures',
          value: frenchHours(exhibit.hours[hemisphere]) || null,
        },
        rarityFact(exhibit.rarity),
      ];
    case 'bug':
      return [
        { icon: 'lieu.webp', label: 'Lieu', value: translate(LOCATION_LABELS, exhibit.location) },
        { icon: 'meteo.webp', label: 'Météo', value: translate(WEATHER_LABELS, exhibit.weather) },
        {
          icon: 'heures.webp',
          label: 'Heures',
          value: frenchHours(exhibit.hours[hemisphere]) || null,
        },
        rarityFact(exhibit.rarity),
      ];
    case 'sea':
      return [
        {
          icon: 'ombre-creature.webp',
          label: 'Ombre',
          value: exhibit.shadowSize && SHADOW_LABELS[exhibit.shadowSize],
        },
        {
          icon: 'vitesse.webp',
          label: 'Vitesse',
          value: translate(SPEED_LABELS, exhibit.shadowMovement),
        },
        {
          icon: 'heures.webp',
          label: 'Heures',
          value: frenchHours(exhibit.hours[hemisphere]) || null,
        },
      ];
    case 'fossil':
      return [{ label: 'Squelette', value: exhibit.group ?? 'Pièce unique' }];
    case 'art':
      return [
        { label: 'Œuvre', value: exhibit.realTitle || null },
        { label: 'Artiste', value: exhibit.artist || null },
        { label: 'Date', value: exhibit.year || null },
        {
          label: 'Copie',
          value: exhibit.hasFake ? 'Il existe des faux !' : 'Toujours authentique',
        },
      ];
  }
}

function rarityFact(rarity: Rarity | null): Fact {
  return {
    icon: 'etoile.svg',
    label: 'Rareté',
    value: rarity && RARITY_LABELS[rarity],
    // RARITIES est rangé du plus commun au plus rare.
    stars: rarity ? RARITIES.indexOf(rarity) + 1 : undefined,
  };
}

/** Un mot inconnu du dictionnaire reste en anglais, plutôt que de disparaître. */
function translate(labels: Record<string, string>, value: string): string | null {
  return labels[value] ?? (value || null);
}
