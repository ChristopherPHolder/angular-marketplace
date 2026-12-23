import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Repair } from '@marketplace/entities/repair/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RepairLabel } from '../repair-label/repair-label';
import { RepairTitlePipe } from '../repair-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-repair-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    RepairLabel,
    RepairTitlePipe,
    TextPipe,
  ],
  templateUrl: './repair-row.html',
  styleUrl: './repair-row.scss',
})
export class RepairRow {
  readonly repair = input.required<Repair>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
