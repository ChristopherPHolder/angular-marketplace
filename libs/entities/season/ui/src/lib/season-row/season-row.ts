import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Season } from '@marketplace/entities/season/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SeasonLabel } from '../season-label/season-label';
import { SeasonTitlePipe } from '../season-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-season-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    SeasonLabel,
    SeasonTitlePipe,
    TextPipe,
  ],
  templateUrl: './season-row.html',
  styleUrl: './season-row.scss',
})
export class SeasonRow {
  readonly season = input.required<Season>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
