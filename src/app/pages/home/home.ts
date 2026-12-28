import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DialogueBox } from '../../components/dialogue-box/dialogue-box';
import { HallScene, Mood } from '../../components/hall-scene/hall-scene';
import { MuseumSearch } from '../../components/museum-search/museum-search';
import { VisitorStats } from '../../components/visitor-stats/visitor-stats';
import { WINGS } from '../../models/wings';
import { CollectionService } from '../../services/collection.service';
import { ExhibitsStore } from '../../services/exhibits.store';
import { VoiceService } from '../../services/voice.service';
import {
  DAY_CONFESSION,
  DAY_GREETING,
  DAY_REUNION,
  isDaytime,
  NIGHT_CONFESSION,
  NIGHT_GREETING,
  NIGHT_REUNION,
  ThibouLine,
} from './greeting';

/** Page d'accueil : Thibou nous reçoit dans le hall et demande ce qui nous amène. */
@Component({
  selector: 'app-home',
  imports: [DialogueBox, HallScene, MuseumSearch, RouterLink, VisitorStats],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly voice = inject(VoiceService);
  protected readonly wings = WINGS;
  protected readonly daytime = isDaytime(new Date());
  /** Déjà venu : Thibou nous reconnaît et montre notre avancement. */
  protected readonly returning = inject(CollectionService).registerVisit();

  protected readonly lines = signal<ThibouLine[]>(this.greeting());
  protected readonly lineIndex = signal(0);
  protected readonly talking = signal(false);
  /** Thibou a fini de parler : c'est à nous de répondre. */
  protected readonly ourTurn = signal(false);
  protected readonly confessed = signal(false);

  protected readonly mood = computed<Mood>(() => this.lines()[this.lineIndex()].mood ?? 'awake');

  constructor() {
    // La recherche et les statistiques ont besoin des pièces dès l'accueil.
    inject(ExhibitsStore).load();
  }

  private greeting(): ThibouLine[] {
    if (this.returning) {
      return this.daytime ? DAY_REUNION : NIGHT_REUNION;
    }
    return this.daytime ? DAY_GREETING : NIGHT_GREETING;
  }

  protected askAboutSleep(): void {
    this.confessed.set(true);
    this.ourTurn.set(false);
    this.lines.set(this.daytime ? DAY_CONFESSION : NIGHT_CONFESSION);
    this.lineIndex.set(0);
  }
}
