import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { OrderStatus, orderTitle } from '@marketplace/entities/order/model';
import { CheckoutStore } from '@marketplace/purchase/checkout/data-access';
import { CheckoutNextSteps } from '@marketplace/purchase/checkout/ui';
import { ConfirmationPageFacts } from '../confirmation-page-facts/confirmation-page-facts';
import { ConfirmationPageHeading } from '../confirmation-page-heading/confirmation-page-heading';
import { ConfirmationPageRelated } from '../confirmation-page-related/confirmation-page-related';
import { ConfirmationPageSkeleton } from '../confirmation-page-skeleton/confirmation-page-skeleton';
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
    CheckoutNextSteps,
    ConfirmationPageFacts,
    ConfirmationPageHeading,
    ConfirmationPageRelated,
    ConfirmationPageSkeleton,
    ConfirmationPageStory,
    LoadFailure,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './confirmation-page.html',
})
export class ConfirmationPage {
  private readonly store = inject(CheckoutStore);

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
}
