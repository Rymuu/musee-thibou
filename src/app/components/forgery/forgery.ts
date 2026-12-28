import { Component, computed, input } from '@angular/core';

import { CLUES } from '../../models/forgeries';
import { Artwork } from '../../models/museum';

/** La vraie œuvre à côté de la copie de Rounard. */
@Component({
  selector: 'app-forgery',
  templateUrl: './forgery.html',
  styleUrl: './forgery.css',
})
export class Forgery {
  readonly artwork = input.required<Artwork>();

  protected readonly clue = computed(() => CLUES[this.artwork().englishName]);
}
