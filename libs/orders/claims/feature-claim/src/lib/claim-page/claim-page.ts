import { Component, computed, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CLAIM_KIND,
  CLAIM_REASON_OPTIONS,
  CLAIM_WISH_OPTIONS,
} from '@marketplace/entities/claim/model';
import { ClaimsStore } from '@marketplace/orders/claims/data-access';
import { ClaimTurn } from '@marketplace/orders/claims/ui';
import { ClaimAnswer } from '../claim-answer/claim-answer';
import { ClaimEvidence } from '../claim-evidence/claim-evidence';

/** One claim: whose turn it is, what was said and shown, and how it ends. */
@Component({
  selector: 'orders-claim-page',
  imports: [
    ChoicePipe,
    ClaimAnswer,
    ClaimEvidence,
    ClaimTurn,
    Icon,
    KindLabel,
    Link,
    LoadFailure,
    LoadingState,
    MarketLink,
    Moments,
    MoneyPipe,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './claim-page.html',
  styleUrl: './claim-page.scss',
})
export class ClaimPage {
  protected readonly claimKind = CLAIM_KIND;
  private readonly store = inject(ClaimsStore);

  protected readonly id = injectRouteId();
  protected readonly claim = this.store.one(this.id);
  protected readonly orderId = computed(() =>
    this.claim.hasValue() ? this.claim.value().orderId : '',
  );
  protected readonly moments = computed((): readonly Moment[] => {
    if (!this.claim.hasValue()) return [];
    const claim = this.claim.value();
    return [
      { label: 'Opened', at: claim.openedAt },
      {
        label: 'Answer by',
        at: CLAIM_KIND.isOpen(claim) ? claim.answerBy : undefined,
      },
    ];
  });
  protected readonly reasons = CLAIM_REASON_OPTIONS;
  protected readonly wishes = CLAIM_WISH_OPTIONS;

  constructor() {
    describePage(() => ({
      title: this.claim.hasValue()
        ? CLAIM_KIND.titleOf(this.claim.value())
        : 'Claim',
      isPrivate: true,
    }));
  }
}
