import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import {
  CATEGORY_STATUSES,
  Category,
  categoryOption,
} from '@marketplace/entities/category/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-category-summary',
  imports: [Badge, Icon, Image, NumberPipe, TextPipe],
  templateUrl: './category-summary.html',
  styleUrl: './category-summary.scss',
})
export class CategorySummary {
  readonly category = input.required<Category>();

  protected readonly status = computed(() =>
    categoryOption(CATEGORY_STATUSES, this.category().status),
  );
}
