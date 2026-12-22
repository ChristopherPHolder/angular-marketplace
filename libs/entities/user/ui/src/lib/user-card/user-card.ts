import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import {
  USER_STATUSES,
  User,
  userOption,
  userTitle,
} from '@marketplace/entities/user/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { UserHighlight } from '../user-highlight/user-highlight';

/** Person for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-user-card',
  imports: [
    Avatar,
    Badge,
    Card,
    CardLink,
    DatePipe,
    MarketLink,
    TextPipe,
    UserHighlight,
  ],
  templateUrl: './user-card.html',
  styleUrl: './user-card.scss',
})
export class UserCard {
  readonly user = input.required<User>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => userTitle(this.user()));
  protected readonly status = computed(() =>
    userOption(USER_STATUSES, this.user().status),
  );
}
