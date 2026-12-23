import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Category } from '@marketplace/entities/category/model';

import { CategoryTitlePipe } from '../category-title-pipe';

/** All categories as one table for paper, with sums below. */
@Component({
  selector: 'entity-category-list-sheet',
  imports: [CategoryTitlePipe, NumberPipe, TextPipe],
  templateUrl: './category-list-sheet.html',
  styleUrl: './category-list-sheet.scss',
})
export class CategoryListSheet {
  readonly categories = input.required<readonly Category[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.categories();
    return {
      listings: all.reduce((total, one) => total + (one.listings ?? 0), 0),
      position: all.reduce((total, one) => total + (one.position ?? 0), 0),
    };
  });

  protected print(): void {
    globalThis.print?.();
  }
}
