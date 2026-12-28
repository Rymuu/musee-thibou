// Modèles de l'application : ce que les composants manipulent.
// Ils ne savent rien du format de l'API (textes, espaces dans les noms, "0"/"1"...).

export type Wing = 'fish' | 'bug' | 'sea' | 'fossil' | 'art';

// Les listes sont dans l'ordre croissant : l'index servira au tri et à remplir les filtres.
export const RARITIES = ['Very common', 'Common', 'Uncommon', 'Rare', 'Very rare'] as const;
export type Rarity = (typeof RARITIES)[number];

export const SHADOW_SIZES = [
  'Tiny',
  'Small',
  'Medium',
  'Large',
  'Very large',
  'Very large (finned)',
  'Huge',
  'Long',
] as const;
export type ShadowSize = (typeof SHADOW_SIZES)[number];

export type Hemisphere = 'north' | 'south';

/** Commun à toutes les pièces du musée. `null` = l'API ne donne pas l'information. */
interface ExhibitBase {
  /**
   * Unique dans tout le musée et stable d'une visite à l'autre, par exemple "fish:Anchovy".
   * C'est lui qu'on gardera dans le localStorage pour les pièces déjà trouvées.
   */
  id: string;
  /** Nom français du jeu. */
  name: string;
  /** Nom donné par l'API : il sert de repère dans nos dictionnaires, et à la recherche. */
  englishName: string;
  imageUrl: string;
  sellPrice: number | null;
}

/** Commun aux êtres vivants : poissons, insectes, créatures marines. */
interface CreatureBase extends ExhibitBase {
  /** Numéro dans l'encyclopédie du jeu (chaque aile a la sienne). */
  number: number | null;
  /** Grande image, pour la fenêtre de détail. */
  renderUrl: string;
  catchphrase: string;
  rarity: Rarity | null;
  /** Par hémisphère, car les horaires de deux poissons changent selon la saison. */
  hours: Record<Hemisphere, string>;
  /** Mois de présence, de 1 (janvier) à 12 (décembre). */
  months: Record<Hemisphere, number[]>;
}

export interface Fish extends CreatureBase {
  wing: 'fish';
  location: string;
  shadowSize: ShadowSize | null;
}

export interface Bug extends CreatureBase {
  wing: 'bug';
  location: string;
  weather: string;
}

export interface SeaCreature extends CreatureBase {
  wing: 'sea';
  shadowSize: ShadowSize | null;
  shadowMovement: string;
}

export interface Fossil extends ExhibitBase {
  wing: 'fossil';
  /** Squelette dont il fait partie, `null` pour un fossile isolé. */
  group: string | null;
}

export interface Artwork extends ExhibitBase {
  wing: 'art';
  /** Titre de l'œuvre réelle, par exemple "The Night Watch". */
  realTitle: string;
  artist: string;
  year: string;
  /** Technique, par exemple "Oil on canvas". */
  medium: string;
  artType: string;
  description: string;
  buyPrice: number | null;
  /** Grande image, pour la fenêtre de détail. */
  renderUrl: string;
  hasFake: boolean;
  fakeRenderUrl: string | null;
  /** Comment distinguer l'original de la contrefaçon. */
  authenticity: string;
}

/**
 * Une pièce du musée, quelle que soit son aile.
 * `wing` sert de discriminant : après `if (item.wing === 'art')`,
 * TypeScript sait que `item.artist` existe.
 */
export type Exhibit = Fish | Bug | SeaCreature | Fossil | Artwork;
