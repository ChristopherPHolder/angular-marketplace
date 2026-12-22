import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Card, CardLink } from '@marketplace/design-system/card';
import { User } from '@marketplace/entities/user/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { UserHighlight } from '../user-highlight/user-highlight';
import { UserLabel } from '../user-label/user-label';
import { UserTitlePipe } from '../user-title-pipe';

/** Person for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-user-card',
  imports: [
    Avatar,
    Card,
    CardLink,
    DatePipe,
    MarketLink,
    TextPipe,
    UserHighlight,
    UserLabel,
    UserTitlePipe,
  ],
  templateUrl: './user-card.html',
  styleUrl: './user-card.scss',
})
export class UserCard {
  readonly user = input.required<User>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
