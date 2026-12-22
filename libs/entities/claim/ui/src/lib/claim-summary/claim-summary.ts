import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Image } from '@marketplace/design-system/image';
import {
  CLAIM_REASON_OPTIONS,
  CLAIM_STATUSES,
  CLAIM_WISH_OPTIONS,
  Claim,
  claimOption,
} from '@marketplace/entities/claim/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-claim-summary',
  imports: [Badge, DatePipe, Image, MoneyPipe, TextPipe],
  templateUrl: './claim-summary.html',
  styleUrl: './claim-summary.scss',
})
export class ClaimSummary {
  readonly claim = input.required<Claim>();

  protected readonly status = computed(() =>
    claimOption(CLAIM_STATUSES, this.claim().status),
  );
  protected readonly reasonOption = computed(() =>
    claimOption(CLAIM_REASON_OPTIONS, this.claim().reason),
  );
  protected readonly wishOption = computed(() =>
    claimOption(CLAIM_WISH_OPTIONS, this.claim().wish),
  );
}
