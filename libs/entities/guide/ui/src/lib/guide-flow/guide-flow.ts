import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  GUIDE_STATUSES,
  Guide,
  nextGuideStatuses,
} from '@marketplace/entities/guide/model';

/** Every status one guide can have, where it is now and what may come next. */
@Component({
  selector: 'entity-guide-flow',
  imports: [TextPipe],
  templateUrl: './guide-flow.html',
  styleUrl: './guide-flow.scss',
})
export class GuideFlow {
  readonly guide = input.required<Guide>();

  protected readonly looking = linkedSignal(() => this.guide().status);
  protected readonly steps = computed(() => {
    const next = nextGuideStatuses(this.guide());
    return GUIDE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.guide().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextGuideStatuses({ ...this.guide(), status: this.looking() });
    return GUIDE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
