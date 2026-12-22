import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import {
  USER_ROLE_OPTIONS,
  USER_STATUSES,
  User,
  userOption,
  userTitle,
} from '@marketplace/entities/user/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-user-row',
  imports: [
    Avatar,
    Badge,
    CardLink,
    DatePipe,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './user-row.html',
  styleUrl: './user-row.scss',
})
export class UserRow {
  readonly user = input.required<User>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => userTitle(this.user()));
  protected readonly status = computed(() =>
    userOption(USER_STATUSES, this.user().status),
  );
  protected readonly roleOption = computed(() =>
    userOption(USER_ROLE_OPTIONS, this.user().role),
  );
}
