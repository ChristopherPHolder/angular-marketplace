import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { LiveShow } from '@marketplace/entities/live-show/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LiveShowTitlePipe } from '../live-show-title-pipe';

/** A small square for a shelf or a dashboard: the picture with its name on it. */
@Component({
  selector: 'entity-live-show-tile',
  imports: [CardLink, Image, LiveShowTitlePipe, MarketLink, NumberPipe],
  templateUrl: './live-show-tile.html',
  styleUrl: './live-show-tile.scss',
})
export class LiveShowTile {
  readonly liveShow = input.required<LiveShow>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
