import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  CLAIM_REASON_OPTIONS,
  CLAIM_STATUSES,
  Claim,
  claimOption,
  claimTitle,
} from '@marketplace/entities/claim/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-claim-row',
  imports: [Badge, CardLink, DatePipe, Icon, MarketLink, MoneyPipe, TextPipe],
  templateUrl: './claim-row.html',
  styleUrl: './claim-row.scss',
})
export class ClaimRow {
  readonly claim = input.required<Claim>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => claimTitle(this.claim()));
  protected readonly status = computed(() =>
    claimOption(CLAIM_STATUSES, this.claim().status),
  );
  protected readonly reasonOption = computed(() =>
    claimOption(CLAIM_REASON_OPTIONS, this.claim().reason),
  );
}
