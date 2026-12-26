import { Component, computed, inject, input } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CLAIM_KIND } from '@marketplace/entities/claim/model';
import { ClaimsStore } from '@marketplace/orders/claims/data-access';
import { problemsWith } from '@marketplace/orders/claims/util';
import { ClaimForm } from '../claim-form/claim-form';
import { ClaimOrderChoice } from '../claim-order-choice/claim-order-choice';

/** Something went wrong with an order: say what, and what would help. */
@Component({
  selector: 'orders-open-a-claim-page',
  imports: [
    Alert,
    Button,
    ClaimForm,
    ClaimOrderChoice,
    EmptyState,
    LoadFailure,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './open-a-claim-page.html',
})
export class OpenAClaimPage {
  private readonly store = inject(ClaimsStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();
  /** What somebody already asked for elsewhere: `?wish=repair`. */
  readonly wish = input<string>();

  protected readonly order = this.store.order(this.orderId);
  protected readonly canGoWrong = computed(
    () => this.order.hasValue() && problemsWith(this.order.value()).length > 0,
  );
  private readonly others = this.store.list(() => {
    const orderId = this.orderId();
    return orderId ? { filters: { orderId } } : undefined;
  });
  /** Nobody should ask twice for the same thing without knowing. */
  protected readonly running = computed(() =>
    (this.others.hasValue() ? this.others.value().items : []).find(
      CLAIM_KIND.isOpen,
    ),
  );

  constructor() {
    describePage(() => ({ title: 'Report a problem', isPrivate: true }));
  }
}
