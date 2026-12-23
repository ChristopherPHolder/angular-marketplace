import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Order,
  OrderStatus,
  orderTitle,
} from '@marketplace/entities/order/model';
import {
  OrderInspector,
  OrderLabel,
  OrderTile,
  OrderTitlePipe,
} from '@marketplace/entities/order/ui';
import { CheckoutStore } from '@marketplace/purchase/checkout/data-access';
import { ConfirmationPageFacts } from '../confirmation-page-facts/confirmation-page-facts';
import { ConfirmationPageStory } from '../confirmation-page-story/confirmation-page-story';

const ACTIONS: readonly MenuAction[] = [
  { name: 'transport.quote', label: 'Have it delivered', icon: 'truck' },
];

/** We have your order, and this is what happens next. */
@Component({
  selector: 'purchase-confirmation-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    ConfirmationPageFacts,
    ConfirmationPageStory,
    Each,
    LoadFailure,
    LoadingState,
    MoneyPipe,
    NextSteps,
    OrderInspector,
    OrderLabel,
    OrderTile,
    OrderTitlePipe,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './confirmation-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    .amount {
      margin: 0;
      font: 600 1.5rem / 1.3 var(--font-heading);
    }
  `,
})
export class ConfirmationPage {
  private readonly store = inject(CheckoutStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly order = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly actions = ACTIONS;

  protected readonly steps = computed(() =>
    this.order.hasValue() ? this.store.steps(this.order.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const order = this.order.hasValue() ? this.order.value() : undefined;
      return {
        title: order ? orderTitle(order) : 'Confirmation',
        description: order?.note,
      };
    });
  }

  protected async move(status: OrderStatus): Promise<void> {
    const order = this.order.value();
    if (!order) return;
    await this.moving.run(async () =>
      this.order.set(await this.store.move(order, status)),
    );
  }
  protected async save(changes: Partial<Order>): Promise<void> {
    const order = this.order.value();
    if (!order) return;
    await this.saving.run(async () =>
      this.order.set(await this.store.change(order.id, changes)),
    );
  }
}
