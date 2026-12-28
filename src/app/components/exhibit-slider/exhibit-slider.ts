import {
  afterRenderEffect,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  linkedSignal,
  output,
  untracked,
  viewChild,
} from '@angular/core';

import { Exhibit } from '../../models/museum';
import { CollectionService } from '../../services/collection.service';
import { ExhibitCard } from '../exhibit-card/exhibit-card';

/** Les pièces une par une. On avance avec les flèches, le clavier, ou en glissant du doigt. */
@Component({
  selector: 'app-exhibit-slider',
  imports: [ExhibitCard],
  templateUrl: './exhibit-slider.html',
  styleUrl: './exhibit-slider.css',
  host: { '(document:keydown)': 'pressKey($event)' },
})
export class ExhibitSlider {
  readonly exhibits = input.required<Exhibit[]>();
  readonly opened = output<Exhibit>();

  protected readonly collection = inject(CollectionService);

  /**
   * La pièce au centre. linkedSignal = un état modifiable, mais recalculé quand la liste change :
   * on repart du début, sauf si la liste a juste perdu la pièce qu'on vient de cocher.
   */
  protected readonly index = linkedSignal<Exhibit[], number>({
    source: this.exhibits,
    computation: (exhibits, previous) => {
      if (!previous) {
        return 0;
      }
      const { source, value } = previous;
      const unchanged = exhibits[value]?.id === source[value]?.id;
      const lostOne = exhibits.length === source.length - 1;
      return unchanged || lostOne ? Math.max(0, Math.min(value, exhibits.length - 1)) : 0;
    },
  });

  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  /** Vrai quand c'est le visiteur qui fait défiler, au doigt ou à la molette, et non nos flèches. */
  protected byHand = false;
  private scrollTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    // Nouvelle liste : on se replace tout de suite, une fois les fiches affichées.
    afterRenderEffect(() => {
      this.exhibits();
      this.scrollTo(untracked(this.index), 'instant');
    });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.scrollTimer));
  }

  protected go(index: number): void {
    if (index < 0 || index >= this.exhibits().length) {
      return;
    }
    this.byHand = false;
    this.index.set(index);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.scrollTo(index, calm ? 'instant' : 'smooth');
  }

  /** ← et → marchent partout dans la page, sauf là où elles servent déjà à autre chose. */
  protected pressKey(event: KeyboardEvent): void {
    const busy =
      event.target instanceof Element && event.target.closest('input, [role=combobox], dialog');
    if (busy || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) {
      return;
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      this.go(this.index() + (event.key === 'ArrowRight' ? 1 : -1));
    }
  }

  /** Après un glissement du doigt : quand tout s'arrête, la pièce la plus centrée devient l'actuelle. */
  protected followScroll(): void {
    clearTimeout(this.scrollTimer);
    if (!this.byHand) {
      return;
    }
    this.scrollTimer = setTimeout(() => {
      const { scrollLeft } = this.track().nativeElement;
      const distances = this.slides().map((slide) => Math.abs(this.offsetOf(slide) - scrollLeft));
      this.index.set(distances.indexOf(Math.min(...distances)));
    }, 150);
  }

  private scrollTo(index: number, behavior: ScrollBehavior): void {
    const slide = this.slides()[index];
    if (slide) {
      // scrollTo n'existe pas dans jsdom, le faux navigateur des tests.
      this.track().nativeElement.scrollTo?.({ left: this.offsetOf(slide), behavior });
    }
  }

  private slides(): HTMLElement[] {
    return [...this.track().nativeElement.children] as HTMLElement[];
  }

  /** Le défilement qui met cette fiche au centre. */
  private offsetOf(slide: HTMLElement): number {
    return slide.offsetLeft - (this.track().nativeElement.clientWidth - slide.offsetWidth) / 2;
  }
}
