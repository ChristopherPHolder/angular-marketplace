import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  CLAIM_REASON_OPTIONS,
  CLAIM_STATUSES,
  Claim,
  claimOption,
  claimTitle,
} from '@marketplace/entities/claim/model';

import { ClaimHighlight } from '../claim-highlight/claim-highlight';

/** The top of a page about one claim. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-claim-header',
  imports: [Badge, ClaimHighlight, DatePipe, Icon, MoneyPipe, TextPipe],
  templateUrl: './claim-header.html',
  styleUrl: './claim-header.scss',
})
export class ClaimHeader {
  readonly claim = input.required<Claim>();

  protected readonly title = computed(() => claimTitle(this.claim()));
  protected readonly status = computed(() =>
    claimOption(CLAIM_STATUSES, this.claim().status),
  );
  protected readonly reasonOption = computed(() =>
    claimOption(CLAIM_REASON_OPTIONS, this.claim().reason),
  );
}
