import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { USER_ROLE_OPTIONS, User } from '@marketplace/entities/user/model';

import { UserTitlePipe } from '../user-title-pipe';

/** All people as one table for paper, with sums below. */
@Component({
  selector: 'entity-user-list-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, UserTitlePipe],
  templateUrl: './user-list-sheet.html',
  styleUrl: './user-list-sheet.scss',
})
export class UserListSheet {
  readonly users = input.required<readonly User[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.users();
    return {
      purchases: all.reduce((total, one) => total + (one.purchases ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly USER_ROLE_OPTIONS = USER_ROLE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
