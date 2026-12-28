import { Mood } from '../../components/hall-scene/hall-scene';
import { DialogueLine } from '../../components/dialogue-box/dialogue-box';

/** Une réplique, avec en plus l'attitude de Thibou. */
export interface ThibouLine extends DialogueLine {
  mood?: Mood;
}

/** Thibou est un oiseau de nuit : il dort de 8 h à 18 h. */
export function isDaytime(date: Date): boolean {
  return date.getHours() >= 8 && date.getHours() < 18;
}

const QUESTION: ThibouLine = { text: 'Alors, dites-moi : qu’est-ce qui vous amène au musée ?' };

const PRESENTATION: ThibouLine = {
  text: 'Je suis Thibou, le conservateur de ce musée. Ouh ouh, quelle joie de vous accueillir !',
};

export const DAY_GREETING: ThibouLine[] = [
  { text: 'Ouuuh… Zzz… Ouuuh…', mood: 'asleep' },
  { text: 'OUH OUH ?! Qui va là ?!', mood: 'startled', shout: true },
  { text: 'Oh, de la visite ! Pardonnez-moi… En plein jour, un hibou a parfois les yeux lourds.' },
  PRESENTATION,
  QUESTION,
];

export const NIGHT_GREETING: ThibouLine[] = [
  { text: 'Ouh ouh ! Bonsoir ! Quelle belle nuit pour visiter un musée.' },
  PRESENTATION,
  QUESTION,
];

const REUNION: ThibouLine = {
  text: 'Mais… c’est vous ! Ouh ouh, quel plaisir de vous revoir ! J’ai gardé le compte de vos trouvailles.',
};

/** Quand on revient, Thibou ne se présente plus. */
export const DAY_REUNION: ThibouLine[] = [...DAY_GREETING.slice(0, 2), REUNION, QUESTION];
export const NIGHT_REUNION: ThibouLine[] = [REUNION, QUESTION];

/** Réponse à la question indiscrète sur son sommeil. */
export const DAY_CONFESSION: ThibouLine[] = [
  { text: 'Moi, dormir ? OUH ! Jamais pendant le service !', mood: 'startled' },
  { text: 'Je réfléchissais. Très profondément. Avec les yeux fermés.' },
  { text: 'Mais revenons à vous : que souhaitez-vous voir ?' },
];

export const NIGHT_CONFESSION: ThibouLine[] = [
  { text: 'Dormir la nuit ? Quelle drôle d’idée ! C’est l’heure où je suis le plus éveillé.' },
  { text: 'Mais revenons à vous : que souhaitez-vous voir ?' },
];
