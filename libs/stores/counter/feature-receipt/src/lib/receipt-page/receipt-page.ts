import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { Order, orderTitle } from '@marketplace/entities/order/model';
import {
  OrderInspector,
  OrderLabel,
  OrderTitlePipe,
} from '@marketplace/entities/order/ui';
import { CounterStore } from '@marketplace/stores/counter/data-access';
import { ReceiptPageFacts } from '../receipt-page-facts/receipt-page-facts';
import { ReceiptPageStory } from '../receipt-page-story/receipt-page-story';

/** What was bought, what was paid, and how. */
@Component({
  selector: 'stores-receipt-page',
  imports: [
    ActionsMenu,
    Alert,
    ListingCollection,
    LoadFailure,
    LoadingState,
    Moments,
    MoneyPipe,
    OrderInspector,
    OrderLabel,
    OrderTitlePipe,
    PageLayout,
    ReceiptPageFacts,
    ReceiptPageStory,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './receipt-page.html',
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
    .amount {
      margin: 0;
      font: 600 1.5rem / 1.3 var(--font-heading);
    }
  `,
})
export class ReceiptPage {
  private readonly store = inject(CounterStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('stores.counter.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly order = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const order = this.order.hasValue() ? this.order.value() : undefined;
    return [
      { label: 'Ordered', at: order?.placedAt },
      { label: 'Arrives', at: order?.expectedAt },
    ];
  });

  constructor() {
    describePage(() => {
      const order = this.order.hasValue() ? this.order.value() : undefined;
      return {
        title: order ? orderTitle(order) : 'Receipt',
        description: order?.note,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Order>): Promise<void> {
    const order = this.order.value();
    if (!order) return;
    await this.saving.run(async () =>
      this.order.set(await this.store.change(order.id, changes)),
    );
  }
}
