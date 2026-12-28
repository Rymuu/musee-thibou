import { Component, inject, input, output } from '@angular/core';

import { Exhibit } from '../../models/museum';
import { CollectionService, View } from '../../services/collection.service';
import { ExhibitCard } from '../exhibit-card/exhibit-card';
import { ExhibitSlider } from '../exhibit-slider/exhibit-slider';

/** Les pièces trouvées, en liste ou en slider. */
@Component({
  selector: 'app-results',
  imports: [ExhibitCard, ExhibitSlider],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results {
  readonly exhibits = input.required<Exhibit[]>();
  readonly view = input<View>('list');
  readonly opened = output<Exhibit>();

  protected readonly collection = inject(CollectionService);
}
