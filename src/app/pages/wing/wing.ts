import {
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { debounceTime, map } from 'rxjs';

import { ExhibitDialog } from '../../components/exhibit-dialog/exhibit-dialog';
import {
  createFiltersForm,
  ExhibitFilters,
} from '../../components/exhibit-filters/exhibit-filters';
import { Results } from '../../components/results/results';
import { SearchBar } from '../../components/search-bar/search-bar';
import { filterExhibits } from '../../models/filters';
import { Exhibit, Wing } from '../../models/museum';
import { CollectionService, View } from '../../services/collection.service';
import { mediaQuery } from '../../services/media-query';
import { ExhibitsStore } from '../../services/exhibits.store';

/** Quelles pièces montrer, selon la collection du visiteur. */
type Show = 'all' | 'missing' | 'owned';

const PLACEHOLDERS: Record<Wing, string> = {
  fish: 'Requin, thon, carpe koï…',
  bug: 'Scarabée, cigale, mante…',
  sea: 'Crabe, poulpe, étoile de mer…',
  fossil: 'Crâne, tricératops, ambre…',
  art: 'Toile, statue, Vermeer…',
};

/** La page d'une aile. Elle relie la recherche, les filtres et les résultats. */
@Component({
  selector: 'app-wing',
  imports: [ExhibitDialog, ExhibitFilters, Results, RouterLink, RouterLinkActive, SearchBar],
  templateUrl: './wing.html',
  styleUrl: './wing.css',
})
export class WingPage {
  protected readonly store = inject(ExhibitsStore);
  private readonly collection = inject(CollectionService);

  protected readonly showOptions: { value: Show; label: string }[] = [
    { value: 'all', label: 'Tout' },
    { value: 'missing', label: 'Il me manque' },
    { value: 'owned', label: 'Je l’ai' },
  ];
  protected readonly viewOptions: { value: View; label: string }[] = [
    { value: 'list', label: 'Liste' },
    { value: 'slider', label: 'Slider' },
  ];
  /** Sur petit écran, on montre toujours la liste d'abord ; le slider reste au choix. */
  private readonly smallScreen = mediaQuery('(max-width: 40rem)');
  private readonly smallView = signal<View>('list');
  protected readonly view = computed(() =>
    this.smallScreen() ? this.smallView() : this.collection.view(),
  );
  protected readonly show = signal<Show>('all');
  /** La pièce ouverte dans la fenêtre de détail. */
  protected readonly selected = signal<Exhibit | null>(null);

  /** Rempli par le routeur avec le `:slug` de l'adresse. */
  readonly slug = input.required<string>();
  /** Rempli avec le `?q=` de l'adresse, quand on arrive depuis la recherche de l'accueil. */
  readonly q = input<string>();

  protected readonly form = createFiltersForm();
  private readonly values = toSignal(
    this.form.valueChanges.pipe(map(() => this.form.getRawValue())),
    { initialValue: this.form.getRawValue() },
  );
  /** On attend une petite pause dans la frappe, pour ne pas tout refiltrer à chaque lettre. */
  private readonly query = toSignal(this.form.controls.query.valueChanges.pipe(debounceTime(250)), {
    initialValue: '',
  });

  // Le routeur a déjà refusé les adresses inconnues (voir app.routes.ts).
  protected readonly wing = computed(() =>
    this.store.wings().find((wing) => wing.slug === this.slug())!,
  );
  protected readonly placeholder = computed(() => PLACEHOLDERS[this.wing().id]);
  protected readonly pieces = computed(() =>
    this.store.exhibits().filter((exhibit) => exhibit.wing === this.wing().id),
  );

  private readonly matching = computed(() =>
    filterExhibits(
      this.pieces(),
      { ...this.values(), query: this.query() },
      this.collection.hemisphere(),
    ),
  );
  protected readonly visiblePieces = computed(() => {
    const show = this.show();
    const owned = this.collection.owned();
    return this.matching().filter(
      (piece) => show === 'all' || owned.has(piece.id) === (show === 'owned'),
    );
  });

  /** Les autres ailes où la recherche donne quelque chose. */
  protected readonly elsewhere = computed(() =>
    this.store.findByWing(this.query()).filter((wing) => wing.id !== this.wing().id),
  );

  /** Un tri par prix, rareté ou numéro vaut pour toute l'aile : les saisons le couperaient en morceaux. */
  protected readonly bySeason = computed(() => this.values().sort === 'name');

  /** Le tri ne cache rien : il ne compte pas comme un filtre. */
  protected readonly isFiltered = computed(() => {
    const { query, location, shadowSize, monthFrom, monthTo } = this.values();
    return (
      query !== '' ||
      this.show() !== 'all' ||
      [location, shadowSize, monthFrom, monthTo].some((value) => value !== null)
    );
  });
  protected readonly emptyMessage = computed(() => {
    if (this.matching().length === 0) {
      return 'Hou… Je ne trouve rien de tel dans cette aile.';
    }
    if (this.show() === 'owned') {
      return 'Rien pour l’instant. À vos filets !';
    }
    return 'Ouh ouh ! Il ne vous manque rien ici !';
  });

  private readonly results = viewChild(Results, { read: ElementRef<HTMLElement> });
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');

  constructor() {
    this.store.load();

    // D'une aile à l'autre, Angular garde la même page : on la remet en ordre nous-mêmes.
    effect(() => {
      this.slug();
      this.selected.set(null);
      // On garde la recherche, mais pas les filtres : un lieu de pêche n'a pas de sens ailleurs.
      this.form.reset({ query: this.q() ?? this.form.controls.query.value });
      this.panel().nativeElement.scrollTop = 0;
    });
  }

  protected chooseView(view: View): void {
    if (this.smallScreen()) {
      this.smallView.set(view);
    } else {
      this.collection.setView(view);
    }
    if (view === 'slider') {
      // Une fois le slider affiché, on défile juste assez pour le voir en entier.
      setTimeout(() =>
        this.results()?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' }),
      );
    }
  }

  protected clear(): void {
    this.show.set('all');
    this.form.reset({ sort: this.form.controls.sort.value });
  }
}
