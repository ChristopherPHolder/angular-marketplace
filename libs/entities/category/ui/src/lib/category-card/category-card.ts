import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  CATEGORY_STATUSES,
  Category,
  categoryOption,
  categoryTitle,
} from '@marketplace/entities/category/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { CategoryHighlight } from '../category-highlight/category-highlight';

/** Category for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-category-card',
  imports: [
    Badge,
    Card,
    CardLink,
    CategoryHighlight,
    Image,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './category-card.html',
  styleUrl: './category-card.scss',
})
export class CategoryCard {
  readonly category = input.required<Category>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => categoryTitle(this.category()));
  protected readonly status = computed(() =>
    categoryOption(CATEGORY_STATUSES, this.category().status),
  );
}
