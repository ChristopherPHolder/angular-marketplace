import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  CLAIM_STATUSES,
  Claim,
  claimOption,
} from '@marketplace/entities/claim/model';

/** Where it stands, in a word and a color: open, waiting for the seller, waiting for the buyer, we are looking into it, decided, withdrawn. */
@Component({
  selector: 'entity-claim-label',
  imports: [Badge, TextPipe],
  templateUrl: './claim-label.html',
  styleUrl: './claim-label.scss',
})
export class ClaimLabel {
  readonly claim = input.required<Claim>();

  protected readonly status = computed(() =>
    claimOption(CLAIM_STATUSES, this.claim().status),
  );
}
