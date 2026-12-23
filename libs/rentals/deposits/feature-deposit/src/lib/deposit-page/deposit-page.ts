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
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Payment,
  PaymentStatus,
  paymentTitle,
} from '@marketplace/entities/payment/model';
import {
  PaymentHighlight,
  PaymentInspector,
  PaymentLabel,
  PaymentTile,
  PaymentTitlePipe,
} from '@marketplace/entities/payment/ui';
import { DepositsStore } from '@marketplace/rentals/deposits/data-access';
import { DepositPageFacts } from '../deposit-page-facts/deposit-page-facts';
import { DepositPageStory } from '../deposit-page-story/deposit-page-story';

/** How much, how it was paid, and when it goes back. */
@Component({
  selector: 'rentals-deposit-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    DepositPageFacts,
    DepositPageStory,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    PaymentHighlight,
    PaymentInspector,
    PaymentLabel,
    PaymentTile,
    PaymentTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './deposit-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class DepositPage {
  private readonly store = inject(DepositsStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly payment = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.payment.hasValue() ? this.store.steps(this.payment.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const payment = this.payment.hasValue()
        ? this.payment.value()
        : undefined;
      return {
        title: payment ? paymentTitle(payment) : 'Deposit',
        description: 'How much, how it was paid, and when it goes back.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: PaymentStatus): Promise<void> {
    const payment = this.payment.value();
    if (!payment) return;
    await this.moving.run(async () =>
      this.payment.set(await this.store.move(payment, status)),
    );
  }
  protected async save(changes: Partial<Payment>): Promise<void> {
    const payment = this.payment.value();
    if (!payment) return;
    await this.saving.run(async () =>
      this.payment.set(await this.store.change(payment.id, changes)),
    );
  }
}
