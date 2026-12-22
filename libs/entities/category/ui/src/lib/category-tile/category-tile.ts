import { Component, computed, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Category, categoryTitle } from '@marketplace/entities/category/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: the picture with its name on it. */
@Component({
  selector: 'entity-category-tile',
  imports: [CardLink, Image, MarketLink, NumberPipe],
  templateUrl: './category-tile.html',
  styleUrl: './category-tile.scss',
})
export class CategoryTile {
  readonly category = input.required<Category>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => categoryTitle(this.category()));
}
