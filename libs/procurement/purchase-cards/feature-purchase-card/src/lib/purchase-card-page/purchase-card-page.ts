import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Payment, paymentTitle } from '@marketplace/entities/payment/model';
import {
  PaymentHighlight,
  PaymentInspector,
  PaymentLabel,
  PaymentTile,
  PaymentTitlePipe,
} from '@marketplace/entities/payment/ui';
import { PurchaseCardsStore } from '@marketplace/procurement/purchase-cards/data-access';
import { PurchaseCardPageFacts } from '../purchase-card-page-facts/purchase-card-page-facts';
import { PurchaseCardPageStory } from '../purchase-card-page-story/purchase-card-page-story';

/** The limit, the recent purchases and missing receipts. */
@Component({
  selector: 'procurement-purchase-card-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    PaymentHighlight,
    PaymentInspector,
    PaymentLabel,
    PaymentTile,
    PaymentTitlePipe,
    PurchaseCardPageFacts,
    PurchaseCardPageStory,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './purchase-card-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class PurchaseCardPage {
  private readonly store = inject(PurchaseCardsStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly payment = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const payment = this.payment.hasValue()
        ? this.payment.value()
        : undefined;
      return {
        title: payment ? paymentTitle(payment) : 'Purchase card',
        description: 'The limit, the recent purchases and missing receipts.',
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Payment>): Promise<void> {
    const payment = this.payment.value();
    if (!payment) return;
    await this.saving.run(async () =>
      this.payment.set(await this.store.change(payment.id, changes)),
    );
  }
}
