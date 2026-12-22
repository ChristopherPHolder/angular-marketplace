import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Claim } from '@marketplace/entities/claim/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ClaimHighlight } from '../claim-highlight/claim-highlight';
import { ClaimLabel } from '../claim-label/claim-label';
import { ClaimTitlePipe } from '../claim-title-pipe';

/** Claim for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-claim-card',
  imports: [
    Card,
    CardLink,
    ClaimHighlight,
    ClaimLabel,
    ClaimTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './claim-card.html',
  styleUrl: './claim-card.scss',
})
export class ClaimCard {
  readonly claim = input.required<Claim>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
