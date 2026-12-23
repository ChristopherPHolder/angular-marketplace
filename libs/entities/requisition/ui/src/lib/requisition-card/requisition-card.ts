import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Requisition } from '@marketplace/entities/requisition/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RequisitionHighlight } from '../requisition-highlight/requisition-highlight';
import { RequisitionLabel } from '../requisition-label/requisition-label';
import { RequisitionTitlePipe } from '../requisition-title-pipe';

/** Requisition for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-requisition-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    RequisitionHighlight,
    RequisitionLabel,
    RequisitionTitlePipe,
    TextPipe,
  ],
  templateUrl: './requisition-card.html',
  styleUrl: './requisition-card.scss',
})
export class RequisitionCard {
  readonly requisition = input.required<Requisition>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
