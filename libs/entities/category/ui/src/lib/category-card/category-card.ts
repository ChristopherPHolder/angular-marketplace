import { Component, input } from '@angular/core';

import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Category } from '@marketplace/entities/category/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { CategoryHighlight } from '../category-highlight/category-highlight';
import { CategoryLabel } from '../category-label/category-label';
import { CategoryTitlePipe } from '../category-title-pipe';

/** Category for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-category-card',
  imports: [
    Card,
    CardLink,
    CategoryHighlight,
    CategoryLabel,
    CategoryTitlePipe,
    Image,
    MarketLink,
  ],
  templateUrl: './category-card.html',
  styleUrl: './category-card.scss',
})
export class CategoryCard {
  readonly category = input.required<Category>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
