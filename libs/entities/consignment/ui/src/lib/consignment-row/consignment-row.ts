import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Consignment } from '@marketplace/entities/consignment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ConsignmentLabel } from '../consignment-label/consignment-label';
import { ConsignmentTitlePipe } from '../consignment-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-consignment-row',
  imports: [
    CardLink,
    ConsignmentLabel,
    ConsignmentTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './consignment-row.html',
  styleUrl: './consignment-row.scss',
})
export class ConsignmentRow {
  readonly consignment = input.required<Consignment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
