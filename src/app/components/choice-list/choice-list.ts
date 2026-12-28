import { Component, computed, ElementRef, forwardRef, inject, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface Choice {
  value: unknown;
  label: string;
}

let nextId = 0;

/**
 * Une liste déroulante au style du musée : celle du navigateur ne peut pas être décorée partout.
 * ControlValueAccessor est le contrat qui permet d'écrire `formControlName` dessus,
 * comme sur un <select> : Angular appelle writeValue, et nous appelons onChange.
 */
@Component({
  selector: 'app-choice-list',
  templateUrl: './choice-list.html',
  styleUrl: './choice-list.css',
  host: { '(focusout)': 'leave($event)' },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => ChoiceList), multi: true },
  ],
})
export class ChoiceList implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly choices = input.required<Choice[]>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly id = `choice-list-${nextId++}`;
  protected readonly open = signal(false);
  /** La ligne surlignée au clavier ou à la souris, pas encore choisie. */
  protected readonly active = signal(0);
  protected readonly value = signal<unknown>(null);
  protected readonly current = computed(() =>
    Math.max(
      0,
      this.choices().findIndex((choice) => choice.value === this.value()),
    ),
  );

  private onChange: (value: unknown) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: unknown): void {
    this.value.set(value);
  }

  registerOnChange(onChange: (value: unknown) => void): void {
    this.onChange = onChange;
  }

  registerOnTouched(onTouched: () => void): void {
    this.onTouched = onTouched;
  }

  protected toggle(): void {
    if (this.open()) {
      this.open.set(false);
    } else {
      this.open.set(true);
      this.highlight(this.current());
    }
  }

  protected choose(index: number): void {
    const { value } = this.choices()[index];
    this.value.set(value);
    this.onChange(value);
    this.open.set(false);
  }

  /** Les touches d'un <select> : flèches, Début, Fin, Entrée, Espace, Échap, ou une lettre. */
  protected pressKey(event: KeyboardEvent): void {
    if (event.ctrlKey || event.altKey || event.metaKey || event.key === 'Tab') {
      return;
    }
    const last = this.choices().length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(this.active() + 1, last),
      ArrowUp: Math.max(this.active() - 1, 0),
      Home: 0,
      End: last,
    };

    if (event.key === 'Escape' && this.open()) {
      this.open.set(false);
    } else if (event.key === 'Enter' || event.key === ' ') {
      if (this.open()) {
        this.choose(this.active());
      } else {
        this.toggle();
      }
    } else if (event.key in moves) {
      if (this.open()) {
        this.highlight(moves[event.key]);
      } else {
        this.toggle();
      }
    } else if (event.key.length === 1) {
      this.jumpTo(event.key);
    } else {
      return;
    }
    // Sinon la page défilerait, ou le bouton recevrait en plus un clic.
    event.preventDefault();
  }

  protected leave(event: FocusEvent): void {
    if (!this.host.nativeElement.contains(event.relatedTarget as Node | null)) {
      this.open.set(false);
      this.onTouched();
    }
  }

  /** Va au prochain choix qui commence par cette lettre, en revenant au début si besoin. */
  private jumpTo(letter: string): void {
    if (!this.open()) {
      this.toggle();
    }
    const count = this.choices().length;
    for (let step = 1; step <= count; step++) {
      const index = (this.active() + step) % count;
      const [first] = this.choices()[index].label.normalize('NFD');
      if (first.toLowerCase() === letter.toLowerCase()) {
        this.highlight(index);
        return;
      }
    }
  }

  private highlight(index: number): void {
    this.active.set(index);
    // On attend que la liste soit affichée pour y faire défiler la bonne ligne.
    setTimeout(() =>
      document.getElementById(`${this.id}-${index}`)?.scrollIntoView?.({ block: 'nearest' }),
    );
  }
}
