import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CATEGORY_STATUSES,
  Category,
} from '@marketplace/entities/category/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CategoryTitlePipe } from '../category-title-pipe';

/** Categories in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-category-board',
  imports: [CategoryTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './category-board.html',
  styleUrl: './category-board.scss',
})
export class CategoryBoard {
  readonly categories = input.required<readonly Category[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    CATEGORY_STATUSES.map((status) => {
      const all = this.categories().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.listings ?? 0), 0),
      };
    }),
  );
}
