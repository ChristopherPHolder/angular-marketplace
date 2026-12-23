import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  ITEM_STATUSES,
  Item,
  nextItemStatuses,
} from '@marketplace/entities/item/model';

/** Every status one item can have, where it is now and what may come next. */
@Component({
  selector: 'entity-item-flow',
  imports: [TextPipe],
  templateUrl: './item-flow.html',
  styleUrl: './item-flow.scss',
})
export class ItemFlow {
  readonly item = input.required<Item>();

  protected readonly looking = linkedSignal(() => this.item().status);
  protected readonly steps = computed(() => {
    const next = nextItemStatuses(this.item());
    return ITEM_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.item().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextItemStatuses({ ...this.item(), status: this.looking() });
    return ITEM_STATUSES.filter(({ value }) => next.includes(value));
  });
}
