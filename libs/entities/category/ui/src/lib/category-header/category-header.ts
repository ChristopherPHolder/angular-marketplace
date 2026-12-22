import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import {
  CATEGORY_STATUSES,
  Category,
  categoryOption,
  categoryTitle,
} from '@marketplace/entities/category/model';

import { CategoryHighlight } from '../category-highlight/category-highlight';

/** The top of a page about one category. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-category-header',
  imports: [Badge, CategoryHighlight, Icon, Image, NumberPipe, TextPipe],
  templateUrl: './category-header.html',
  styleUrl: './category-header.scss',
})
export class CategoryHeader {
  readonly category = input.required<Category>();

  protected readonly title = computed(() => categoryTitle(this.category()));
  protected readonly status = computed(() =>
    categoryOption(CATEGORY_STATUSES, this.category().status),
  );
}
