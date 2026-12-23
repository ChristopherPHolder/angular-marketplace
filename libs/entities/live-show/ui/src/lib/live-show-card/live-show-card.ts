import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { LiveShow } from '@marketplace/entities/live-show/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LiveShowHighlight } from '../live-show-highlight/live-show-highlight';
import { LiveShowLabel } from '../live-show-label/live-show-label';
import { LiveShowTitlePipe } from '../live-show-title-pipe';

/** Live show for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-live-show-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Image,
    LiveShowHighlight,
    LiveShowLabel,
    LiveShowTitlePipe,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './live-show-card.html',
  styleUrl: './live-show-card.scss',
})
export class LiveShowCard {
  readonly liveShow = input.required<LiveShow>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
