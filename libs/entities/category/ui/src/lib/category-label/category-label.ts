import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  CATEGORY_STATUSES,
  Category,
  categoryOption,
} from '@marketplace/entities/category/model';

/** Where it stands, in a word and a color: visible, hidden. */
@Component({
  selector: 'entity-category-label',
  imports: [Badge, TextPipe],
  templateUrl: './category-label.html',
  styleUrl: './category-label.scss',
})
export class CategoryLabel {
  readonly category = input.required<Category>();

  protected readonly status = computed(() =>
    categoryOption(CATEGORY_STATUSES, this.category().status),
  );
}
