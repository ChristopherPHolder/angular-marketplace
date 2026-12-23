import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  CATEGORY_STATUSES,
  Category,
  nextCategoryStatuses,
} from '@marketplace/entities/category/model';

/** Every status one category can have, where it is now and what may come next. */
@Component({
  selector: 'entity-category-flow',
  imports: [TextPipe],
  templateUrl: './category-flow.html',
  styleUrl: './category-flow.scss',
})
export class CategoryFlow {
  readonly category = input.required<Category>();

  protected readonly looking = linkedSignal(() => this.category().status);
  protected readonly steps = computed(() => {
    const next = nextCategoryStatuses(this.category());
    return CATEGORY_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.category().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextCategoryStatuses({
      ...this.category(),
      status: this.looking(),
    });
    return CATEGORY_STATUSES.filter(({ value }) => next.includes(value));
  });
}
