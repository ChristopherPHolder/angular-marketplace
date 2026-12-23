import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { CardLink } from '@marketplace/design-system/card';
import { Partner } from '@marketplace/entities/partner/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PartnerTitlePipe } from '../partner-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-partner-tile',
  imports: [Avatar, CardLink, MarketLink, MoneyPipe, PartnerTitlePipe],
  templateUrl: './partner-tile.html',
  styleUrl: './partner-tile.scss',
})
export class PartnerTile {
  readonly partner = input.required<Partner>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
