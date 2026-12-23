import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  SEASON_STATUSES,
  Season,
  nextSeasonStatuses,
} from '@marketplace/entities/season/model';

/** Every status one season ticket can have, where it is now and what may come next. */
@Component({
  selector: 'entity-season-flow',
  imports: [TextPipe],
  templateUrl: './season-flow.html',
  styleUrl: './season-flow.scss',
})
export class SeasonFlow {
  readonly season = input.required<Season>();

  protected readonly looking = linkedSignal(() => this.season().status);
  protected readonly steps = computed(() => {
    const next = nextSeasonStatuses(this.season());
    return SEASON_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.season().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextSeasonStatuses({
      ...this.season(),
      status: this.looking(),
    });
    return SEASON_STATUSES.filter(({ value }) => next.includes(value));
  });
}
