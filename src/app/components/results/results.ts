import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, input, output } from '@angular/core';

import { Exhibit } from '../../models/museum';
import { groupBySeason, SeasonGroup } from '../../models/seasons';
import { CollectionService, View } from '../../services/collection.service';
import { ExhibitCard } from '../exhibit-card/exhibit-card';
import { ExhibitSlider } from '../exhibit-slider/exhibit-slider';

/** Les pièces trouvées : en liste, rangées par saison, ou en slider. */
@Component({
  selector: 'app-results',
  imports: [ExhibitCard, ExhibitSlider, NgTemplateOutlet],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results {
  readonly exhibits = input.required<Exhibit[]>();
  readonly view = input<View>('list');
  readonly opened = output<Exhibit>();

  protected readonly collection = inject(CollectionService);

  protected readonly groups = computed(() =>
    groupBySeason(this.exhibits(), this.collection.hemisphere(), new Date().getMonth() + 1),
  );

  /** Un <ng-template> perd les types : on les redonne ici. */
  protected piecesOf(group: SeasonGroup): Exhibit[] {
    return group.pieces;
  }
}
