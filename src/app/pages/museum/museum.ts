import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ExhibitsStore } from '../../services/exhibits.store';

/** Le guide du musée : le menu qui mène aux cinq ailes. */
@Component({
  selector: 'app-museum',
  imports: [RouterLink],
  templateUrl: './museum.html',
  styleUrl: './museum.css',
})
export class Museum {
  protected readonly store = inject(ExhibitsStore);

  constructor() {
    this.store.load();
  }
}
