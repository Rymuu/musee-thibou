import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  ElementRef,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';

import { Exhibit } from '../../models/museum';
import { isSameList, PAGE_SIZE, PageGroup, pageOf } from '../../models/pages';
import { groupBySeason } from '../../models/seasons';
import { CollectionService, View } from '../../services/collection.service';
import { ExhibitCard } from '../exhibit-card/exhibit-card';
import { ExhibitSlider } from '../exhibit-slider/exhibit-slider';
import { Pagination } from '../pagination/pagination';

/** Les pièces trouvées : en liste, rangées par saison et par pages, ou en slider. */
@Component({
  selector: 'app-results',
  imports: [ExhibitCard, ExhibitSlider, NgTemplateOutlet, Pagination],
  templateUrl: './results.html',
  styleUrl: './results.css',
  // -1 : on peut y placer le focus depuis le code, mais pas avec la touche Tab.
  host: { tabindex: '-1' },
})
export class Results {
  readonly exhibits = input.required<Exhibit[]>();
  readonly view = input<View>('list');
  /** Ranger la liste par saison. Sinon, elle garde exactement l'ordre reçu. */
  readonly bySeason = input(true);
  readonly opened = output<Exhibit>();

  protected readonly collection = inject(CollectionService);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  private readonly groups = computed(() =>
    this.bySeason()
      ? groupBySeason(this.exhibits(), this.collection.hemisphere(), new Date().getMonth() + 1)
      : [{ title: '', pieces: this.exhibits() }],
  );

  /** Toutes les pièces, dans l'ordre où la liste les montre. */
  private readonly ordered = computed(() => this.groups().flatMap((group) => group.pieces));
  protected readonly pageCount = computed(() => Math.ceil(this.ordered().length / PAGE_SIZE));

  /** Une nouvelle recherche ou un nouveau tri ramène à la première page ; cocher une pièce, non. */
  protected readonly page = linkedSignal<Exhibit[], number>({
    source: this.ordered,
    computation: (ordered, previous) =>
      previous && isSameList(previous.source, ordered)
        ? Math.max(0, Math.min(previous.value, this.pageCount() - 1))
        : 0,
  });
  protected readonly visibleGroups = computed(() => pageOf(this.groups(), this.page()));

  /** On remonte en haut de la liste, et le clavier repart de là aussi. */
  protected goTo(page: number): void {
    this.page.set(page);
    const host = this.host.nativeElement;
    host.focus({ preventScroll: true });
    // scrollIntoView n'existe pas dans jsdom, le faux navigateur des tests.
    host.scrollIntoView?.({ block: 'start' });
  }

  /** Un <ng-template> perd les types : on les redonne ici. */
  protected piecesOf(group: PageGroup): Exhibit[] {
    return group.pieces;
  }
}
