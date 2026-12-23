import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  LOT_STATUSES,
  Lot,
  nextLotStatuses,
} from '@marketplace/entities/lot/model';

/** Every status one lot can have, where it is now and what may come next. */
@Component({
  selector: 'entity-lot-flow',
  imports: [TextPipe],
  templateUrl: './lot-flow.html',
  styleUrl: './lot-flow.scss',
})
export class LotFlow {
  readonly lot = input.required<Lot>();

  protected readonly looking = linkedSignal(() => this.lot().status);
  protected readonly steps = computed(() => {
    const next = nextLotStatuses(this.lot());
    return LOT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.lot().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextLotStatuses({ ...this.lot(), status: this.looking() });
    return LOT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
