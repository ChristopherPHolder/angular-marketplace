import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  USER_STATUSES,
  User,
  nextUserStatuses,
} from '@marketplace/entities/user/model';

/** Every status one person can have, where it is now and what may come next. */
@Component({
  selector: 'entity-user-flow',
  imports: [TextPipe],
  templateUrl: './user-flow.html',
  styleUrl: './user-flow.scss',
})
export class UserFlow {
  readonly user = input.required<User>();

  protected readonly looking = linkedSignal(() => this.user().status);
  protected readonly steps = computed(() => {
    const next = nextUserStatuses(this.user());
    return USER_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.user().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextUserStatuses({ ...this.user(), status: this.looking() });
    return USER_STATUSES.filter(({ value }) => next.includes(value));
  });
}
