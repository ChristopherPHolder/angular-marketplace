import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { ROLE_STATUSES, Role } from '@marketplace/entities/role/model';

/** How many roles there are of each kind. */
@Component({
  selector: 'entity-role-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './role-breakdown.html',
  styleUrl: './role-breakdown.scss',
})
export class RoleBreakdown {
  readonly roles = input.required<readonly Role[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] = ROLE_STATUSES;
    const all = this.roles();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
      };
    });
  });
}
