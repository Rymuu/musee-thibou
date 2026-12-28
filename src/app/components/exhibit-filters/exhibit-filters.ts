import { Component, computed, inject, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Filters, isKindOf, SORTS } from '../../models/filters';
import { locationLabel, MONTH_NAMES, shadowLabel } from '../../models/french';
import { Exhibit, SHADOW_SIZES, Wing } from '../../models/museum';
import { CollectionService } from '../../services/collection.service';
import { mediaQuery } from '../../services/media-query';
import { ChoiceList } from '../choice-list/choice-list';

/** Un formulaire réactif qui a exactement les champs de `Filters`. */
export type FiltersForm = FormGroup<{ [Key in keyof Filters]: FormControl<Filters[Key]> }>;

export function createFiltersForm(): FiltersForm {
  // nonNullable : reset() revient à ces valeurs de départ, au lieu de tout mettre à null.
  const nonNullable = { nonNullable: true } as const;
  return new FormGroup({
    query: new FormControl('', nonNullable),
    location: new FormControl<Filters['location']>(null),
    shadowSize: new FormControl<Filters['shadowSize']>(null),
    monthFrom: new FormControl<Filters['monthFrom']>(null),
    monthTo: new FormControl<Filters['monthTo']>(null),
    sort: new FormControl<Filters['sort']>('name', nonNullable),
  });
}

/** Les filtres et le tri. Chaque aile ne montre que ceux qui ont un sens pour elle. */
@Component({
  selector: 'app-exhibit-filters',
  imports: [ChoiceList, ReactiveFormsModule],
  templateUrl: './exhibit-filters.html',
  styleUrl: './exhibit-filters.css',
})
export class ExhibitFilters {
  readonly form = input.required<FiltersForm>();
  readonly wing = input.required<Wing>();
  /** Toutes les pièces de l'aile : on en déduit les choix à proposer. */
  readonly pieces = input.required<Exhibit[]>();

  protected readonly collection = inject(CollectionService);

  protected readonly months = [
    { value: null, label: 'N’importe quand' },
    ...MONTH_NAMES.map((label, index) => ({ value: index + 1, label })),
  ];
  protected readonly sorts = computed(() =>
    SORTS.filter((sort) => sort.wings.includes(this.wing())),
  );
  protected readonly locations = computed(() => [
    { value: null, label: 'Partout' },
    ...mainKinds(this.pieces().map((piece) => ('location' in piece ? piece.location : '')))
      .map((value) => ({ value, label: locationLabel(value) }))
      .sort((a, b) => a.label.localeCompare(b.label, 'fr')),
  ]);
  protected readonly shadows = computed(() => {
    const sizes = this.pieces().map((piece) => ('shadowSize' in piece ? piece.shadowSize : null));
    // On part de SHADOW_SIZES pour garder l'ordre, de la plus petite à la plus longue.
    const present = mainKinds(SHADOW_SIZES.filter((size) => sizes.includes(size)));
    return [
      { value: null, label: 'Toutes' },
      ...present.map((value) => ({ value, label: shadowLabel(value) })),
    ];
  });
  /** Les fossiles et les œuvres ne dépendent pas des saisons. */
  protected readonly isSeasonal = computed(() => ['fish', 'bug', 'sea'].includes(this.wing()));

  /** Sur petit écran, les filtres se replient pour laisser voir les pièces. */
  protected readonly roomy = mediaQuery('(min-width: 60rem)');
}

/** Sans doublons, et sans "River (clifftop)" si "River" est déjà là. */
function mainKinds<T extends string>(values: T[]): T[] {
  const unique = [...new Set(values)].filter((value) => value !== '');
  return unique.filter(
    (value) => !unique.some((other) => other !== value && isKindOf(value, other)),
  );
}
