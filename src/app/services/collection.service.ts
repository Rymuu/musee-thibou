import { Injectable, signal } from '@angular/core';

import { Hemisphere } from '../models/museum';

const OWNED_KEY = 'musee-thibou.owned';
const VISITED_KEY = 'musee-thibou.visited';
const VIEW_KEY = 'musee-thibou.view';
const HEMISPHERE_KEY = 'musee-thibou.hemisphere';

export type View = 'list' | 'slider';

/** Ce que le visiteur a déjà trouvé et ses réglages, gardés dans le navigateur entre deux visites. */
@Injectable({ providedIn: 'root' })
export class CollectionService {
  private readonly ownedState = signal<ReadonlySet<string>>(readOwned());
  private readonly hemisphereState = signal<Hemisphere>(
    localStorage.getItem(HEMISPHERE_KEY) === 'south' ? 'south' : 'north',
  );

  private readonly viewState = signal<View>(
    localStorage.getItem(VIEW_KEY) === 'slider' ? 'slider' : 'list',
  );

  /** Les `id` des pièces trouvées, par exemple "bug:ant". */
  readonly owned = this.ownedState.asReadonly();
  readonly hemisphere = this.hemisphereState.asReadonly();
  /** Comment afficher les résultats. */
  readonly view = this.viewState.asReadonly();

  /** Note la visite, et dit si le visiteur était déjà venu. */
  registerVisit(): boolean {
    const returning = localStorage.getItem(VISITED_KEY) !== null || this.owned().size > 0;
    localStorage.setItem(VISITED_KEY, 'yes');
    return returning;
  }

  toggle(id: string): void {
    // Toujours un nouveau Set, comme avec un state React : modifier l'ancien ne préviendrait personne.
    const owned = new Set(this.owned());
    if (!owned.delete(id)) {
      owned.add(id);
    }
    this.ownedState.set(owned);
    localStorage.setItem(OWNED_KEY, JSON.stringify([...owned]));
  }

  setView(view: View): void {
    this.viewState.set(view);
    localStorage.setItem(VIEW_KEY, view);
  }

  setHemisphere(hemisphere: Hemisphere): void {
    this.hemisphereState.set(hemisphere);
    localStorage.setItem(HEMISPHERE_KEY, hemisphere);
  }
}

/** Le localStorage est modifiable par n'importe qui : on ne garde que ce qui a la bonne forme. */
function readOwned(): Set<string> {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(OWNED_KEY) ?? '[]');
    return new Set(Array.isArray(saved) ? saved.filter((id) => typeof id === 'string') : []);
  } catch {
    return new Set();
  }
}
