import { Component, computed, input } from '@angular/core';

import { Avatar } from '@marketplace/design-system/avatar';
import { User, userTitle } from '@marketplace/entities/user/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small picture. */
@Component({
  selector: 'entity-user-label',
  imports: [Avatar, MarketLink],
  templateUrl: './user-label.html',
  styleUrl: './user-label.scss',
})
export class UserLabel {
  readonly user = input.required<User>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => userTitle(this.user()));
}
