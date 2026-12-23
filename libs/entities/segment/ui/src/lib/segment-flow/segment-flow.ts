import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  SEGMENT_STATUSES,
  Segment,
  nextSegmentStatuses,
} from '@marketplace/entities/segment/model';

/** Every status one segment can have, where it is now and what may come next. */
@Component({
  selector: 'entity-segment-flow',
  imports: [TextPipe],
  templateUrl: './segment-flow.html',
  styleUrl: './segment-flow.scss',
})
export class SegmentFlow {
  readonly segment = input.required<Segment>();

  protected readonly looking = linkedSignal(() => this.segment().status);
  protected readonly steps = computed(() => {
    const next = nextSegmentStatuses(this.segment());
    return SEGMENT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.segment().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextSegmentStatuses({
      ...this.segment(),
      status: this.looking(),
    });
    return SEGMENT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
