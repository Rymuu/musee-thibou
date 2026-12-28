import { Component, computed, input, output } from '@angular/core';

/** Les boutons de page. Il ne connaît pas les pièces : il dit seulement quelle page on demande. */
@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.html',
  styleUrl: './pagination.css',
})
export class Pagination {
  /** La page actuelle, à partir de 0. */
  readonly page = input.required<number>();
  readonly pageCount = input.required<number>();
  readonly picked = output<number>();

  protected readonly pages = computed(() =>
    Array.from({ length: this.pageCount() }, (_, index) => index),
  );
}
