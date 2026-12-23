import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { USER_ROLE_OPTIONS, User } from '@marketplace/entities/user/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { UserTitlePipe } from '../user-title-pipe';

/** People in the order of member since, month by month. */
@Component({
  selector: 'entity-user-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, UserTitlePipe],
  templateUrl: './user-timeline.html',
  styleUrl: './user-timeline.scss',
})
export class UserTimeline {
  readonly users = input.required<readonly User[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.users()
      .filter((one) => one.joinedAt)
      .sort((a, b) => (a.joinedAt ?? '').localeCompare(b.joinedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, User[]>();
    for (const one of dated) {
      const month = (one.joinedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly USER_ROLE_OPTIONS = USER_ROLE_OPTIONS;
}
