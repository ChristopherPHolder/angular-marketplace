import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { OrderStatus, orderTitle } from '@marketplace/entities/order/model';
import { CheckoutStore } from '@marketplace/purchase/checkout/data-access';
import { CheckoutNextSteps } from '@marketplace/purchase/checkout/ui';
import { ConfirmationPageHeader } from '../confirmation-page-header/confirmation-page-header';
import { ConfirmationPageMainSection } from '../confirmation-page-main-section/confirmation-page-main-section';
import { ConfirmationPageRelatedSection } from '../confirmation-page-related-section/confirmation-page-related-section';
import { ConfirmationPageSkeleton } from '../confirmation-page-skeleton/confirmation-page-skeleton';
import { ConfirmationPageSummary } from '../confirmation-page-summary/confirmation-page-summary';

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
    ConfirmationPageHeader,
    ConfirmationPageMainSection,
    ConfirmationPageRelatedSection,
    ConfirmationPageSkeleton,
    ConfirmationPageSummary,
    LoadFailure,
    Moments,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './confirmation-page.html',
  styles: `
    .columns {
      display: grid;
      gap: calc(var(--space) * 8);
      margin-block: calc(var(--space) * 6);
    }
    .columns > div {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 8);
      min-inline-size: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    @media (width >= 60rem) {
      .columns {
        grid-template-columns: minmax(0, 1fr) 22rem;
      }
      aside {
        position: sticky;
        inset-block-start: calc(var(--space) * 4);
        align-self: start;
      }
    }
  `,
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
  protected readonly moments = computed((): readonly Moment[] => {
    const order = this.order.hasValue() ? this.order.value() : undefined;
    return [
      { label: 'Ordered', at: order?.placedAt },
      { label: 'Arrives', at: order?.expectedAt },
    ];
  });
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
