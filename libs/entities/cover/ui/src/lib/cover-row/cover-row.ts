import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Cover } from '@marketplace/entities/cover/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CoverLabel } from '../cover-label/cover-label';
import { CoverTitlePipe } from '../cover-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-cover-row',
  imports: [
    CardLink,
    CoverLabel,
    CoverTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './cover-row.html',
  styleUrl: './cover-row.scss',
})
export class CoverRow {
  readonly cover = input.required<Cover>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
