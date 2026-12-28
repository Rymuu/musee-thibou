import { Wing } from './museum';

export interface WingInfo {
  id: Wing;
  /** Morceau d'adresse : /musee/poissons */
  slug: string;
  label: string;
  /** La pièce dont l'icône représente l'aile (nom anglais). */
  cover: string;
  /** Ce qu'en dit Thibou. */
  motto: string;
}

/** Les cinq ailes, dans l'ordre de la visite. */
export const WINGS: WingInfo[] = [
  {
    id: 'fish',
    slug: 'poissons',
    label: 'Poissons',
    cover: 'Clown fish',
    motto: 'Des ruisseaux aux grandes profondeurs.',
  },
  {
    id: 'bug',
    slug: 'insectes',
    label: 'Insectes',
    cover: 'Monarch butterfly',
    motto: 'Brrr… Je vous attends à l’entrée.',
  },
  {
    id: 'sea',
    slug: 'creatures-marines',
    label: 'Créatures marines',
    cover: 'Octopus',
    motto: 'Les trésors que l’on remonte en plongée.',
  },
  {
    id: 'fossil',
    slug: 'fossiles',
    label: 'Fossiles',
    cover: 'Ammonite',
    motto: 'Des millions d’années nous contemplent.',
  },
  {
    id: 'art',
    slug: 'art',
    label: 'Œuvres d’art',
    cover: 'Scenic painting',
    motto: 'Chefs-d’œuvre garantis authentiques.',
  },
];
