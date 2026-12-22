import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { CardLink } from '@marketplace/design-system/card';
import { Client } from '@marketplace/entities/client/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ClientTitlePipe } from '../client-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-client-tile',
  imports: [Avatar, CardLink, ClientTitlePipe, MarketLink, MoneyPipe],
  templateUrl: './client-tile.html',
  styleUrl: './client-tile.scss',
})
export class ClientTile {
  readonly client = input.required<Client>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
