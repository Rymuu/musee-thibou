import { computed, inject, Injectable, signal } from '@angular/core';

import { matchesQuery } from '../models/filters';
import { Exhibit } from '../models/museum';
import { WINGS } from '../models/wings';
import { CollectionService } from './collection.service';
import { NookipediaService } from './nookipedia.service';

/** Les pièces du musée et l'état du chargement, partagés par toutes les pages. */
@Injectable({ providedIn: 'root' })
export class ExhibitsStore {
  private readonly nookipedia = inject(NookipediaService);
  private readonly collection = inject(CollectionService);

  private readonly exhibitsState = signal<Exhibit[]>([]);
  private readonly loadingState = signal(false);
  private readonly errorState = signal('');

  readonly exhibits = this.exhibitsState.asReadonly();
  readonly loading = this.loadingState.asReadonly();
  readonly errorMessage = this.errorState.asReadonly();

  /** Les cinq ailes, avec leur icône, leur nombre de pièces et combien le visiteur en a trouvé. */
  readonly wings = computed(() =>
    WINGS.map((wing) => {
      const pieces = this.exhibits().filter((exhibit) => exhibit.wing === wing.id);
      const icon = pieces.find((piece) => piece.englishName === wing.cover)?.imageUrl;
      const owned = pieces.filter((piece) => this.collection.owned().has(piece.id)).length;
      return { ...wing, icon, count: pieces.length, owned };
    }),
  );
  /** Le total trouvé, toutes ailes confondues. */
  readonly ownedCount = computed(() => this.wings().reduce((sum, wing) => sum + wing.owned, 0));

  /** Les ailes où la recherche donne quelque chose, avec le nombre de pièces trouvées. */
  findByWing(query: string) {
    if (!query.trim()) {
      return [];
    }
    const matches = this.exhibits().filter((exhibit) => matchesQuery(exhibit, query));
    return this.wings()
      .map((wing) => ({
        ...wing,
        found: matches.filter((exhibit) => exhibit.wing === wing.id).length,
      }))
      .filter((wing) => wing.found > 0);
  }

  /** Sans effet si les pièces sont déjà là ou en route. Après une erreur, réessaie. */
  load(): void {
    if (this.loading() || this.exhibits().length > 0) {
      return;
    }
    this.loadingState.set(true);
    this.errorState.set('');
    this.nookipedia.exhibits$.subscribe({
      next: (exhibits) => {
        this.exhibitsState.set(exhibits);
        this.loadingState.set(false);
      },
      error: (error: Error) => {
        this.errorState.set(error.message);
        this.loadingState.set(false);
      },
    });
  }
}
