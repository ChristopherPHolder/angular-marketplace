import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { USER_ROLE_OPTIONS, User } from '@marketplace/entities/user/model';

import { UserTitlePipe } from '../user-title-pipe';

/** Everything about one person beside a list, in groups that fold. */
@Component({
  selector: 'entity-user-detail-panel',
  imports: [DatePipe, NumberPipe, TextPipe, UserTitlePipe],
  templateUrl: './user-detail-panel.html',
  styleUrl: './user-detail-panel.scss',
})
export class UserDetailPanel {
  readonly user = input.required<User>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly USER_ROLE_OPTIONS = USER_ROLE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.user().id);
    this.copied.set(true);
  }
}
