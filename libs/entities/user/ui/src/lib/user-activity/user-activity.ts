import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { User } from '@marketplace/entities/user/model';

import { UserTitlePipe } from '../user-title-pipe';

/** What happened to one person and what is still ahead, from its dates. */
@Component({
  selector: 'entity-user-activity',
  imports: [DatePipe, NumberPipe, TextPipe, UserTitlePipe],
  templateUrl: './user-activity.html',
  styleUrl: './user-activity.scss',
})
export class UserActivity {
  readonly user = input.required<User>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Member since', at: this.user().joinedAt },
      { label: 'Last seen', at: this.user().lastSeenAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
