import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import {
  USER_ROLE_OPTIONS,
  USER_STATUSES,
  User,
  userOption,
  userTitle,
} from '@marketplace/entities/user/model';

import { UserHighlight } from '../user-highlight/user-highlight';

/** The top of a page about one person. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-user-header',
  imports: [Avatar, Badge, DatePipe, NumberPipe, TextPipe, UserHighlight],
  templateUrl: './user-header.html',
  styleUrl: './user-header.scss',
})
export class UserHeader {
  readonly user = input.required<User>();

  protected readonly title = computed(() => userTitle(this.user()));
  protected readonly status = computed(() =>
    userOption(USER_STATUSES, this.user().status),
  );
  protected readonly roleOption = computed(() =>
    userOption(USER_ROLE_OPTIONS, this.user().role),
  );
}
