import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Partner } from '@marketplace/entities/partner/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PartnerHighlight } from '../partner-highlight/partner-highlight';
import { PartnerLabel } from '../partner-label/partner-label';
import { PartnerTitlePipe } from '../partner-title-pipe';

/** Partner for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-partner-card',
  imports: [
    Avatar,
    Card,
    CardLink,
    DatePipe,
    MarketLink,
    PartnerHighlight,
    PartnerLabel,
    PartnerTitlePipe,
    TextPipe,
  ],
  templateUrl: './partner-card.html',
  styleUrl: './partner-card.scss',
})
export class PartnerCard {
  readonly partner = input.required<Partner>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
