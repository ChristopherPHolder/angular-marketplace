import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  USER_ROLE_OPTIONS,
  USER_STATUSES,
  User,
} from '@marketplace/entities/user/model';

/** How many people there are of each kind and what they add up to. */
@Component({
  selector: 'entity-user-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './user-breakdown.html',
  styleUrl: './user-breakdown.scss',
})
export class UserBreakdown {
  readonly users = input.required<readonly User[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'role'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? USER_STATUSES : USER_ROLE_OPTIONS;
    const all = this.users();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.purchases ?? 0), 0),
      };
    });
  });
}
