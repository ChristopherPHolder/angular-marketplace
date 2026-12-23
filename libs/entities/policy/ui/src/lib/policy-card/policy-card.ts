import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Policy } from '@marketplace/entities/policy/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PolicyHighlight } from '../policy-highlight/policy-highlight';
import { PolicyLabel } from '../policy-label/policy-label';
import { PolicyTitlePipe } from '../policy-title-pipe';

/** Policy for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-policy-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    PolicyHighlight,
    PolicyLabel,
    PolicyTitlePipe,
    TextPipe,
  ],
  templateUrl: './policy-card.html',
  styleUrl: './policy-card.scss',
})
export class PolicyCard {
  readonly policy = input.required<Policy>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
