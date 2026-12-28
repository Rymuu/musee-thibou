import { Component, input } from '@angular/core';

export type Mood = 'asleep' | 'awake' | 'startled';

/**
 * Thibou dans le hall du musée (images du jeu).
 * Aucune logique ici : les inputs deviennent des classes, et le CSS anime.
 */
@Component({
  selector: 'app-hall-scene',
  templateUrl: './hall-scene.html',
  styleUrl: './hall-scene.css',
})
export class HallScene {
  readonly mood = input<Mood>('awake');
  readonly talking = input(false);
  /** Hall éclairé ou dans la pénombre. */
  readonly lit = input(true);
}
