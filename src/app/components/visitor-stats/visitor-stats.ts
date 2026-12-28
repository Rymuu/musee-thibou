import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MONTH_NAMES } from '../../models/french';
import { CollectionService } from '../../services/collection.service';
import { ExhibitsStore } from '../../services/exhibits.store';

/** Où en est la collection du visiteur, en tout et aile par aile. */
@Component({
  selector: 'app-visitor-stats',
  imports: [RouterLink],
  templateUrl: './visitor-stats.html',
  styleUrl: './visitor-stats.css',
})
export class VisitorStats {
  protected readonly store = inject(ExhibitsStore);
  private readonly collection = inject(CollectionService);

  private readonly month = new Date().getMonth() + 1;
  protected readonly monthName = MONTH_NAMES[this.month - 1].toLowerCase();

  /** Les bestioles qui manquent encore et qu'on peut attraper ce mois-ci. */
  protected readonly catchableCount = computed(() => {
    const hemisphere = this.collection.hemisphere();
    return this.store
      .exhibits()
      .filter(
        (exhibit) =>
          'months' in exhibit &&
          exhibit.months[hemisphere].includes(this.month) &&
          !this.collection.owned().has(exhibit.id),
      ).length;
  });
}
