import { Component, computed, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { CardLink } from '@marketplace/design-system/card';
import { User, userTitle } from '@marketplace/entities/user/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-user-tile',
  imports: [Avatar, CardLink, MarketLink, NumberPipe],
  templateUrl: './user-tile.html',
  styleUrl: './user-tile.scss',
})
export class UserTile {
  readonly user = input.required<User>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => userTitle(this.user()));
}
