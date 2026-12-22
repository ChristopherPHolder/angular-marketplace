import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Category, categoryTitle } from '@marketplace/entities/category/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-category-label',
  imports: [Icon, MarketLink],
  templateUrl: './category-label.html',
  styleUrl: './category-label.scss',
})
export class CategoryLabel {
  readonly category = input.required<Category>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => categoryTitle(this.category()));
}
