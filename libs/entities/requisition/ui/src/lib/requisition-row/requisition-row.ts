import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Requisition } from '@marketplace/entities/requisition/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RequisitionLabel } from '../requisition-label/requisition-label';
import { RequisitionTitlePipe } from '../requisition-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-requisition-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    RequisitionLabel,
    RequisitionTitlePipe,
    TextPipe,
  ],
  templateUrl: './requisition-row.html',
  styleUrl: './requisition-row.scss',
})
export class RequisitionRow {
  readonly requisition = input.required<Requisition>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
