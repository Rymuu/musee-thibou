/** Comment reconnaître une copie de Rounard : ce qui cloche, et ce qu'on doit voir sur la vraie. */
export interface Clue {
  fake: string;
  real: string;
}

/** Traduit des explications de l'API (en anglais). La clé est le nom anglais de l'œuvre. */
export const CLUES: Record<string, Clue> = {
  'Academic painting': {
    fake: 'Une tache de café en haut à droite, et une clé scotchée au dos.',
    real: 'Ni tache, ni clé.',
  },
  'Amazing painting': {
    fake: 'L’homme en noir, au centre, n’a pas de chapeau.',
    real: 'L’homme en noir porte un chapeau.',
  },
  'Ancient statue': {
    fake: 'Deux antennes sur la tête. La nuit, ses yeux brillent !',
    real: 'Pas d’antennes.',
  },
  'Basic painting': {
    fake: 'Le garçon a une coupe au bol et une longue frange.',
    real: 'Ses cheveux sont plus courts et ondulés.',
  },
  'Beautiful statue': {
    fake: 'Elle porte des colliers autour du cou.',
    real: 'Son cou est nu.',
  },
  'Detailed painting': {
    fake: 'Les fleurs sont violettes, et il n’y a ni tampon ni signature à gauche.',
    real: 'Les fleurs sont bleues, avec le tampon et la signature à gauche.',
  },
  'Famous painting': {
    fake: 'Ses sourcils sont levés.',
    real: 'Ses sourcils sont détendus.',
  },
  'Gallant statue': {
    fake: 'Il tient un livre sous le bras.',
    real: 'Pas de livre.',
  },
  'Graceful painting': {
    fake: 'Le col blanc a disparu et la femme remplit tout le cadre.',
    real: 'Elle a un col blanc et prend moins de place dans le cadre.',
  },
  'Informative statue': {
    fake: 'La pierre est bleue et brille la nuit.',
    real: 'La pierre est d’un gris terne.',
  },
  'Jolly painting': {
    fake: 'Il manque l’artichaut sur le torse.',
    real: 'Il y a un artichaut sur le torse.',
  },
  'Motherly statue': {
    fake: 'La louve tire la langue.',
    real: 'On ne voit pas sa langue.',
  },
  'Moving painting': {
    fake: 'On voit le ciel derrière la femme de droite, et des fleurs flottent.',
    real: 'Il y a des arbres derrière elle.',
  },
  'Mystic statue': {
    fake: 'Une boucle à l’oreille droite.',
    real: 'Pas de boucle d’oreille.',
  },
  'Quaint painting': {
    fake: 'Le lait coule à flots.',
    real: 'Il n’y a qu’un mince filet de lait.',
  },
  'Robust statue': {
    fake: 'Il porte une montre au poignet droit.',
    real: 'Pas de montre.',
  },
  'Rock-head statue': {
    fake: 'Elle sourit légèrement.',
    real: 'Sa bouche est neutre.',
  },
  'Scary painting': {
    fake: 'Ses sourcils remontent au milieu : il a l’air triste.',
    real: 'Ses sourcils plongent au milieu : il a l’air en colère.',
  },
  'Scenic painting': {
    fake: 'Un seul chasseur en bas à gauche.',
    real: 'Deux chasseurs.',
  },
  'Serene painting': {
    fake: 'L’hermine a un pelage noir et blanc.',
    real: 'L’hermine est toute blanche.',
  },
  'Solemn painting': {
    fake: 'L’homme du fond lève le bras droit, comme pour saluer.',
    real: 'Son bras passe derrière le rideau.',
  },
  'Tremendous statue': {
    fake: 'Il y a un couvercle.',
    real: 'Le dessus est ouvert.',
  },
  'Valiant statue': {
    fake: 'Elle est inversée : c’est la jambe gauche qui avance.',
    real: 'C’est la jambe droite qui avance.',
  },
  'Warrior statue': {
    fake: 'Il tient une pelle.',
    real: 'Pas de pelle.',
  },
  'Wild painting left half': {
    fake: 'Le dieu du tonnerre est vert.',
    real: 'Il est blanc.',
  },
  'Wild painting right half': {
    fake: 'Le dieu du vent est blanc.',
    real: 'Il est vert.',
  },
  'Wistful painting': {
    fake: 'Sa boucle d’oreille est en forme d’étoile.',
    real: 'Sa boucle d’oreille est ronde.',
  },
};
