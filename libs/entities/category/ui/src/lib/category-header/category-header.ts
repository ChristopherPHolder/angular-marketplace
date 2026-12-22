import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { Category } from '@marketplace/entities/category/model';

import { CategoryHighlight } from '../category-highlight/category-highlight';
import { CategoryLabel } from '../category-label/category-label';
import { CategoryTitlePipe } from '../category-title-pipe';

/** The top of a page about one category. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-category-header',
  imports: [
    CategoryHighlight,
    CategoryLabel,
    CategoryTitlePipe,
    Icon,
    Image,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './category-header.html',
  styleUrl: './category-header.scss',
})
export class CategoryHeader {
  readonly category = input.required<Category>();
}
