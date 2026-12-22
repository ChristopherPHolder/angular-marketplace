import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { CardLink } from '@marketplace/design-system/card';
import { App } from '@marketplace/entities/app/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AppTitlePipe } from '../app-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-app-tile',
  imports: [AppTitlePipe, Avatar, CardLink, MarketLink, NumberPipe],
  templateUrl: './app-tile.html',
  styleUrl: './app-tile.scss',
})
export class AppTile {
  readonly app = input.required<App>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
