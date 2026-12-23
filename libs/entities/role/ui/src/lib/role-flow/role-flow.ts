import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  ROLE_STATUSES,
  Role,
  nextRoleStatuses,
} from '@marketplace/entities/role/model';

/** Every status one role can have, where it is now and what may come next. */
@Component({
  selector: 'entity-role-flow',
  imports: [TextPipe],
  templateUrl: './role-flow.html',
  styleUrl: './role-flow.scss',
})
export class RoleFlow {
  readonly role = input.required<Role>();

  protected readonly looking = linkedSignal(() => this.role().status);
  protected readonly steps = computed(() => {
    const next = nextRoleStatuses(this.role());
    return ROLE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.role().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextRoleStatuses({ ...this.role(), status: this.looking() });
    return ROLE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
