import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { LiveShow } from '@marketplace/entities/live-show/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LiveShowLabel } from '../live-show-label/live-show-label';
import { LiveShowTitlePipe } from '../live-show-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-live-show-row',
  imports: [
    CardLink,
    DatePipe,
    Image,
    LiveShowLabel,
    LiveShowTitlePipe,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './live-show-row.html',
  styleUrl: './live-show-row.scss',
})
export class LiveShowRow {
  readonly liveShow = input.required<LiveShow>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
