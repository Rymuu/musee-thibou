import { DecimalPipe } from '@angular/common';
import {
  afterRenderEffect,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';

import { noteOf } from '../../models/french-notes';
import { Exhibit } from '../../models/museum';
import { relatedTo } from '../../models/related';
import { CollectionService } from '../../services/collection.service';
import { ExhibitsStore } from '../../services/exhibits.store';
import { ExhibitCard } from '../exhibit-card/exhibit-card';
import { Forgery } from '../forgery/forgery';

/**
 * La fenêtre de détail, pour les cinq ailes.
 * On utilise <dialog> : le navigateur gère lui-même la touche Échap et le focus.
 */
@Component({
  selector: 'app-exhibit-dialog',
  imports: [DecimalPipe, ExhibitCard, Forgery],
  templateUrl: './exhibit-dialog.html',
  styleUrl: './exhibit-dialog.css',
})
export class ExhibitDialog {
  readonly exhibit = input.required<Exhibit>();
  readonly closed = output<void>();
  /** Le visiteur a choisi une pièce voisine. */
  readonly picked = output<Exhibit>();

  protected readonly collection = inject(CollectionService);
  private readonly store = inject(ExhibitsStore);

  protected readonly note = computed(() => noteOf(this.exhibit()));
  protected readonly noteTitle = computed(() =>
    'months' in this.exhibit() ? 'Quand on l’attrape' : 'Le mot de Thibou',
  );
  protected readonly related = computed(() => relatedTo(this.exhibit(), this.store.exhibits()));

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly close = viewChild.required<ElementRef<HTMLButtonElement>>('close');

  constructor() {
    // À l'ouverture, puis à chaque pièce voisine choisie : on repart du haut de la fenêtre.
    afterRenderEffect(() => {
      this.exhibit();
      const dialog = this.dialog().nativeElement;
      if (!dialog.open) {
        dialog.showModal();
      }
      dialog.scrollTop = 0;
      this.close().nativeElement.focus({ preventScroll: true });
    });
  }

  /** Un clic sur le voile sombre touche <dialog> lui-même, pas son contenu. */
  protected closeFromBackdrop(event: MouseEvent): void {
    const dialog = this.dialog().nativeElement;
    if (event.target === dialog) {
      dialog.close();
    }
  }
}
