import { TestBed } from '@angular/core/testing';

import { CollectionService } from './collection.service';

describe('CollectionService', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => localStorage.clear());

  /** Un service tout neuf, comme après un rechargement de la page. */
  const visit = () => {
    TestBed.resetTestingModule();
    return TestBed.inject(CollectionService);
  };

  it('retient les pièces trouvées d’une visite à l’autre', () => {
    const collection = visit();
    collection.toggle('bug:ant');
    collection.toggle('fish:Char');
    collection.toggle('bug:ant');

    expect([...visit().owned()]).toEqual(['fish:Char']);
  });

  it('repart de zéro si la sauvegarde est abîmée', () => {
    localStorage.setItem('musee-thibou.owned', '{oups');
    expect(visit().owned().size).toBe(0);
  });
});
