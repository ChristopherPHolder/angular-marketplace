import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  STORE_STATUSES,
  Store,
  nextStoreStatuses,
} from '@marketplace/entities/store/model';

/** Every status one store can have, where it is now and what may come next. */
@Component({
  selector: 'entity-store-flow',
  imports: [TextPipe],
  templateUrl: './store-flow.html',
  styleUrl: './store-flow.scss',
})
export class StoreFlow {
  readonly store = input.required<Store>();

  protected readonly looking = linkedSignal(() => this.store().status);
  protected readonly steps = computed(() => {
    const next = nextStoreStatuses(this.store());
    return STORE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.store().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextStoreStatuses({ ...this.store(), status: this.looking() });
    return STORE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
