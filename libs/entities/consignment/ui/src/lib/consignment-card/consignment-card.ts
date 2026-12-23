import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Consignment } from '@marketplace/entities/consignment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ConsignmentHighlight } from '../consignment-highlight/consignment-highlight';
import { ConsignmentLabel } from '../consignment-label/consignment-label';
import { ConsignmentTitlePipe } from '../consignment-title-pipe';

/** Consignment for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-consignment-card',
  imports: [
    Card,
    CardLink,
    ConsignmentHighlight,
    ConsignmentLabel,
    ConsignmentTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './consignment-card.html',
  styleUrl: './consignment-card.scss',
})
export class ConsignmentCard {
  readonly consignment = input.required<Consignment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
