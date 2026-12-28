import {
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';

import { VoiceService } from '../../services/voice.service';

export interface DialogueLine {
  text: string;
  /** Réplique criée : texte plus gros et voix plus aiguë. */
  shout?: boolean;
}

const LETTER_DELAY_MS = 50;

/** Bulle de dialogue : écrit chaque réplique lettre par lettre, avec la voix. */
@Component({
  selector: 'app-dialogue-box',
  templateUrl: './dialogue-box.html',
  styleUrl: './dialogue-box.css',
})
export class DialogueBox {
  private readonly voice = inject(VoiceService);

  readonly speaker = input.required<string>();
  readonly lines = input.required<DialogueLine[]>();
  /** `model` = une prop que l'enfant peut aussi modifier : [(index)] côté parent. */
  readonly index = model(0);
  /** Émis quand la dernière réplique est entièrement affichée. */
  readonly finished = output<void>();
  /** `true` pendant que le texte s'écrit, pour animer le personnage. */
  readonly talking = output<boolean>();

  /** On n'entend le personnage qu'une fois qu'on lui a adressé la parole. */
  private spokenTo = false;
  /** La prochaine réplique s'affiche d'un coup, parce qu'on a passé le dialogue. */
  private instant = false;
  private readonly letterCount = signal(0);

  protected readonly line = computed(() => this.lines()[this.index()]);
  protected readonly visibleText = computed(() => this.line().text.slice(0, this.letterCount()));
  protected readonly isComplete = computed(() => this.letterCount() >= this.line().text.length);
  protected readonly isLast = computed(() => this.index() === this.lines().length - 1);

  constructor() {
    inject(DestroyRef).onDestroy(() => this.voice.stop());

    // Relancé à chaque changement de réplique, comme un useEffect([line]).
    // Ici, pas de tableau de dépendances : Angular repère les signaux lus.
    effect((onCleanup) => {
      const line = this.line();
      if (this.instant || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.instant = false;
        this.letterCount.set(line.text.length);
        return;
      }

      this.letterCount.set(0);
      const timer = setInterval(() => {
        if (this.isComplete()) {
          clearInterval(timer);
          return;
        }
        if (this.spokenTo) {
          this.voice.say(line.text, this.letterCount(), line.shout);
        }
        this.letterCount.update((count) => count + 1);
      }, LETTER_DELAY_MS);
      onCleanup(() => clearInterval(timer));
    });

    effect(() => this.talking.emit(!this.isComplete()));

    effect(() => {
      if (this.isLast() && this.isComplete()) {
        this.finished.emit();
      }
    });
  }

  /** Va droit à la dernière réplique, déjà écrite. */
  protected skip(): void {
    this.voice.stop();
    if (this.isLast()) {
      this.letterCount.set(this.line().text.length);
    } else {
      this.instant = true;
      this.index.set(this.lines().length - 1);
    }
  }

  /** Premier clic : affiche toute la réplique. Clic suivant : passe à la suite. */
  protected next(): void {
    // Les navigateurs interdisent le son avant un clic : celui-ci l'autorise.
    this.voice.unlock();
    this.spokenTo = true;

    if (!this.isComplete()) {
      this.voice.stop();
      this.letterCount.set(this.line().text.length);
    } else if (!this.isLast()) {
      this.index.update((index) => index + 1);
    }
  }
}
