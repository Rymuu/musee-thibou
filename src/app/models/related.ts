import { locationLabel, shadowLabel } from './french';
import { Exhibit } from './museum';

const MAX_RELATED = 8;
const UNKNOWN_ARTIST = 'Artiste inconnu';

export interface Related {
  title: string;
  pieces: Exhibit[];
}

/** Les pièces qui ont un point commun avec celle-ci : le lieu, le squelette, l'artiste… */
export function relatedTo(exhibit: Exhibit, all: Exhibit[]): Related {
  const { title, test } = commonPoint(exhibit, all);
  return {
    title,
    pieces: all.filter((other) => other.id !== exhibit.id && test(other)).slice(0, MAX_RELATED),
  };
}

function commonPoint(
  exhibit: Exhibit,
  all: Exhibit[],
): { title: string; test: (other: Exhibit) => boolean } {
  switch (exhibit.wing) {
    case 'fish':
    case 'bug':
      return {
        title: `Au même endroit : ${locationLabel(exhibit.location)}`,
        test: (other) => other.wing === exhibit.wing && other.location === exhibit.location,
      };
    case 'sea':
      return {
        title: exhibit.shadowSize
          ? `Avec la même ombre : ${shadowLabel(exhibit.shadowSize)}`
          : 'Avec la même ombre',
        test: (other) => other.wing === 'sea' && other.shadowSize === exhibit.shadowSize,
      };
    case 'fossil':
      return {
        title: exhibit.group ? 'Le reste du squelette' : 'D’autres pièces uniques',
        test: (other) => other.wing === 'fossil' && other.group === exhibit.group,
      };
    case 'art': {
      const sameArtist = (other: Exhibit) =>
        other.wing === 'art' &&
        !['', UNKNOWN_ARTIST].includes(exhibit.artist) &&
        other.artist === exhibit.artist;
      if (all.some((other) => other.id !== exhibit.id && sameArtist(other))) {
        return { title: `Du même artiste : ${exhibit.artist}`, test: sameArtist };
      }
      // La plupart des artistes n'ont qu'une œuvre au musée : on montre alors le même genre.
      return {
        title: 'Dans la même galerie',
        test: (other) => other.wing === 'art' && other.artType === exhibit.artType,
      };
    }
  }
}
