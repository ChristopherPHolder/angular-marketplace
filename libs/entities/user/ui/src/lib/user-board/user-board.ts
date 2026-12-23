import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  USER_ROLE_OPTIONS,
  USER_STATUSES,
  User,
} from '@marketplace/entities/user/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { UserTitlePipe } from '../user-title-pipe';

/** People in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-user-board',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, UserTitlePipe],
  templateUrl: './user-board.html',
  styleUrl: './user-board.scss',
})
export class UserBoard {
  readonly users = input.required<readonly User[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    USER_STATUSES.map((status) => {
      const all = this.users().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.purchases ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly USER_ROLE_OPTIONS = USER_ROLE_OPTIONS;
}
