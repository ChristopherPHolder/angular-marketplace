import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { USER_ROLE_OPTIONS, User } from '@marketplace/entities/user/model';

import { UserLabel } from '../user-label/user-label';
import { UserTitlePipe } from '../user-title-pipe';

/** One person on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-user-print-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, UserLabel, UserTitlePipe],
  templateUrl: './user-print-sheet.html',
  styleUrl: './user-print-sheet.scss',
})
export class UserPrintSheet {
  readonly user = input.required<User>();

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
