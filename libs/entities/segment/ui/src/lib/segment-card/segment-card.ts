import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Segment } from '@marketplace/entities/segment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SegmentHighlight } from '../segment-highlight/segment-highlight';
import { SegmentLabel } from '../segment-label/segment-label';
import { SegmentTitlePipe } from '../segment-title-pipe';

/** Segment for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-segment-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    SegmentHighlight,
    SegmentLabel,
    SegmentTitlePipe,
    TextPipe,
  ],
  templateUrl: './segment-card.html',
  styleUrl: './segment-card.scss',
})
export class SegmentCard {
  readonly segment = input.required<Segment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
