import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  RELEASE_STATUSES,
  Release,
  nextReleaseStatuses,
} from '@marketplace/entities/release/model';

/** Every status one release can have, where it is now and what may come next. */
@Component({
  selector: 'entity-release-flow',
  imports: [TextPipe],
  templateUrl: './release-flow.html',
  styleUrl: './release-flow.scss',
})
export class ReleaseFlow {
  readonly release = input.required<Release>();

  protected readonly looking = linkedSignal(() => this.release().status);
  protected readonly steps = computed(() => {
    const next = nextReleaseStatuses(this.release());
    return RELEASE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.release().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextReleaseStatuses({
      ...this.release(),
      status: this.looking(),
    });
    return RELEASE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
