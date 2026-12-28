import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

/** Le champ de recherche. La page possède le formulaire, lui n'en affiche qu'un morceau. */
@Component({
  selector: 'app-search-bar',
  imports: [ReactiveFormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  readonly control = input.required<FormControl<string>>();
  readonly placeholder = input('');
}
