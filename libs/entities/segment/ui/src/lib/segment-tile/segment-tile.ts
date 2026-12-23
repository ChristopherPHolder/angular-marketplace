import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Segment } from '@marketplace/entities/segment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SegmentTitlePipe } from '../segment-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-segment-tile',
  imports: [CardLink, Icon, MarketLink, NumberPipe, SegmentTitlePipe],
  templateUrl: './segment-tile.html',
  styleUrl: './segment-tile.scss',
})
export class SegmentTile {
  readonly segment = input.required<Segment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
