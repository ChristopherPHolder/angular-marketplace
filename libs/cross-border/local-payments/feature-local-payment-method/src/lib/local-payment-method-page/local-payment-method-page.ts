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
import { Permissions } from '@marketplace/core/permissions/util';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LocalPaymentsStore } from '@marketplace/cross-border/local-payments/data-access';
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
import { LocalPaymentMethodPageFacts } from '../local-payment-method-page-facts/local-payment-method-page-facts';
import { LocalPaymentMethodPageStory } from '../local-payment-method-page-story/local-payment-method-page-story';

/** Where it is offered, what it costs and how often it works. */
@Component({
  selector: 'cross-border-local-payment-method-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    LocalPaymentMethodPageFacts,
    LocalPaymentMethodPageStory,
    Moments,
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
  templateUrl: './local-payment-method-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class LocalPaymentMethodPage {
  private readonly store = inject(LocalPaymentsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('cross-border.local-payments.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly payment = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const payment = this.payment.hasValue() ? this.payment.value() : undefined;
    return [
      { label: 'Started', at: payment?.createdAt },
      { label: 'Settled', at: payment?.settledAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.payment.hasValue() &&
    this.permissions.can('cross-border.local-payments.manage')
      ? this.store.steps(this.payment.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const payment = this.payment.hasValue()
        ? this.payment.value()
        : undefined;
      return {
        title: payment ? paymentTitle(payment) : 'Local payment method',
        description:
          'Where it is offered, what it costs and how often it works.',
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
