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
import { OffsetsStore } from '@marketplace/sustainability/offsets/data-access';
import { OffsetPurchasePageFacts } from '../offset-purchase-page-facts/offset-purchase-page-facts';
import { OffsetPurchasePageStory } from '../offset-purchase-page-story/offset-purchase-page-story';

/** Project, amount and certificate. */
@Component({
  selector: 'sustainability-offset-purchase-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    OffsetPurchasePageFacts,
    OffsetPurchasePageStory,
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
  templateUrl: './offset-purchase-page.html',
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
export class OffsetPurchasePage {
  private readonly store = inject(OffsetsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('sustainability.offsets.manage'),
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
    this.permissions.can('sustainability.offsets.manage')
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
        title: payment ? paymentTitle(payment) : 'Offset purchase',
        description: 'Project, amount and certificate.',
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
