import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Role } from '@marketplace/entities/role/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RoleTitlePipe } from '../role-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-role-tile',
  imports: [CardLink, Icon, MarketLink, NumberPipe, RoleTitlePipe],
  templateUrl: './role-tile.html',
  styleUrl: './role-tile.scss',
})
export class RoleTile {
  readonly role = input.required<Role>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
