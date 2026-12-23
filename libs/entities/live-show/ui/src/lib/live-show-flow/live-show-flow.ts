import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  LIVE_SHOW_STATUSES,
  LiveShow,
  nextLiveShowStatuses,
} from '@marketplace/entities/live-show/model';

/** Every status one live show can have, where it is now and what may come next. */
@Component({
  selector: 'entity-live-show-flow',
  imports: [TextPipe],
  templateUrl: './live-show-flow.html',
  styleUrl: './live-show-flow.scss',
})
export class LiveShowFlow {
  readonly liveShow = input.required<LiveShow>();

  protected readonly looking = linkedSignal(() => this.liveShow().status);
  protected readonly steps = computed(() => {
    const next = nextLiveShowStatuses(this.liveShow());
    return LIVE_SHOW_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.liveShow().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextLiveShowStatuses({
      ...this.liveShow(),
      status: this.looking(),
    });
    return LIVE_SHOW_STATUSES.filter(({ value }) => next.includes(value));
  });
}
