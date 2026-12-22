import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  CLAIM_STATUSES,
  Claim,
  claimOption,
  claimTitle,
} from '@marketplace/entities/claim/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ClaimHighlight } from '../claim-highlight/claim-highlight';

/** Claim for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-claim-card',
  imports: [
    Badge,
    Card,
    CardLink,
    ClaimHighlight,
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

  protected readonly title = computed(() => claimTitle(this.claim()));
  protected readonly status = computed(() =>
    claimOption(CLAIM_STATUSES, this.claim().status),
  );
}
