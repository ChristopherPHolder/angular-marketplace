import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  COVER_STATUSES,
  Cover,
  nextCoverStatuses,
} from '@marketplace/entities/cover/model';

/** Every status one cover can have, where it is now and what may come next. */
@Component({
  selector: 'entity-cover-flow',
  imports: [TextPipe],
  templateUrl: './cover-flow.html',
  styleUrl: './cover-flow.scss',
})
export class CoverFlow {
  readonly cover = input.required<Cover>();

  protected readonly looking = linkedSignal(() => this.cover().status);
  protected readonly steps = computed(() => {
    const next = nextCoverStatuses(this.cover());
    return COVER_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.cover().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextCoverStatuses({ ...this.cover(), status: this.looking() });
    return COVER_STATUSES.filter(({ value }) => next.includes(value));
  });
}
