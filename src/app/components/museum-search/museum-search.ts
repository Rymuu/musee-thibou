import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { debounceTime, map } from 'rxjs';

import { matchesQuery } from '../../models/filters';
import { CollectionService } from '../../services/collection.service';
import { ExhibitsStore } from '../../services/exhibits.store';
import { SearchBar } from '../search-bar/search-bar';

const MAX_SUGGESTIONS = 5;

/** Cherche dans les cinq ailes à la fois, et mène à la bonne. */
@Component({
  selector: 'app-museum-search',
  imports: [ReactiveFormsModule, RouterLink, SearchBar],
  templateUrl: './museum-search.html',
  styleUrl: './museum-search.css',
})
export class MuseumSearch {
  protected readonly store = inject(ExhibitsStore);
  protected readonly collection = inject(CollectionService);
  private readonly router = inject(Router);

  protected readonly control = new FormControl('', { nonNullable: true });
  protected readonly query = toSignal(
    this.control.valueChanges.pipe(
      debounceTime(250),
      map((query) => query.trim()),
    ),
    { initialValue: '' },
  );

  protected readonly wings = computed(() => this.store.findByWing(this.query()));
  protected readonly suggestions = computed(() => {
    const query = this.query().toLowerCase();
    if (!query) {
      return [];
    }
    // Les noms qui commencent par la recherche d'abord : "thon" avant "python".
    const rank = (name: string) => (name.toLowerCase().startsWith(query) ? 0 : 1);
    return this.store
      .exhibits()
      .filter((exhibit) => matchesQuery(exhibit, query))
      .sort((a, b) => rank(a.name) - rank(b.name) || a.name.localeCompare(b.name, 'fr'))
      .slice(0, MAX_SUGGESTIONS)
      .map((exhibit) => ({
        exhibit,
        wing: this.store.wings().find((wing) => wing.id === exhibit.wing)!,
      }));
  });

  /** Touche Entrée : on ouvre l'aile qui a le plus de résultats. */
  protected openBestWing(event: Event): void {
    event.preventDefault();
    // On lit le champ lui-même : la pause de 250 ms n'est peut-être pas finie.
    const query = this.control.value.trim();
    const [best] = this.store.findByWing(query).sort((a, b) => b.found - a.found);
    if (best) {
      this.router.navigate(['/musee', best.slug], { queryParams: { q: query } });
    }
  }
}
