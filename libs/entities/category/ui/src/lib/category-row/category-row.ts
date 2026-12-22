import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { Category } from '@marketplace/entities/category/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { CategoryLabel } from '../category-label/category-label';
import { CategoryTitlePipe } from '../category-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-category-row',
  imports: [
    CardLink,
    CategoryLabel,
    CategoryTitlePipe,
    Icon,
    Image,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './category-row.html',
  styleUrl: './category-row.scss',
})
export class CategoryRow {
  readonly category = input.required<Category>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
