import { DecimalPipe } from '@angular/common';
import { booleanAttribute, Component, computed, input, output, signal } from '@angular/core';

import { factsOf, MONTH_NAMES } from '../../models/french';
import { Exhibit, Hemisphere } from '../../models/museum';

/** La fiche d'une pièce. Elle ne sait pas où la collection est rangée : elle prévient, c'est tout. */
@Component({
  selector: 'app-exhibit-card',
  imports: [DecimalPipe],
  templateUrl: './exhibit-card.html',
  styleUrls: ['./exhibit-card.css', './exhibit-card.small.css'],
  host: {
    '[class.owned]': 'owned()',
    '[class.large]': 'large()',
    '[class.unfolded]': 'unfolded()',
  },
})
export class ExhibitCard {
  readonly exhibit = input.required<Exhibit>();
  readonly hemisphere = input.required<Hemisphere>();
  readonly owned = input(false);
  /** Version du slider : grande image à côté des informations. */
  readonly large = input(false, { transform: booleanAttribute });
  /** Dans la fenêtre de détail : plus rien à ouvrir. */
  readonly alone = input(false, { transform: booleanAttribute });
  /** Sur petit écran, la fiche est une simple ligne qu'on déplie. */
  protected readonly unfolded = signal(false);

  readonly toggled = output<void>();
  readonly opened = output<void>();

  protected readonly picture = computed(() => {
    const exhibit = this.exhibit();
    // Les fossiles n'ont pas de grande image.
    return (this.large() && 'renderUrl' in exhibit && exhibit.renderUrl) || exhibit.imageUrl;
  });
  protected readonly facts = computed(() => factsOf(this.exhibit(), this.hemisphere()));

  protected readonly detailsLabel = computed(() =>
    this.exhibit().wing === 'art' ? 'Vraie ou fausse ?' : 'Voir le détail',
  );

  /** Les douze mois de présence, ou `null` pour les fossiles et les œuvres. */
  protected readonly calendar = computed(() => {
    const exhibit = this.exhibit();
    if (!('months' in exhibit)) {
      return null;
    }
    const present = exhibit.months[this.hemisphere()];
    return MONTH_NAMES.map((name, index) => ({
      name,
      present: present.includes(index + 1),
      now: index === new Date().getMonth(),
    }));
  });
}
