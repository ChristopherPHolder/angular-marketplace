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
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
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
import { PreSeasonStore } from '@marketplace/wholesale/pre-season/data-access';
import { SeasonOrderPageFacts } from '../season-order-page-facts/season-order-page-facts';
import { SeasonOrderPageStory } from '../season-order-page-story/season-order-page-story';

/** The booked quantities, delivery windows and what may still change. */
@Component({
  selector: 'wholesale-season-order-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    MoneyPipe,
    NextSteps,
    OrderInspector,
    OrderLabel,
    OrderTile,
    OrderTitlePipe,
    PageLayout,
    RecordHeading,
    SeasonOrderPageFacts,
    SeasonOrderPageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './season-order-page.html',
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
export class SeasonOrderPage {
  private readonly store = inject(PreSeasonStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('wholesale.pre-season.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly order = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const order = this.order.hasValue() ? this.order.value() : undefined;
    return [
      { label: 'Ordered', at: order?.placedAt },
      { label: 'Arrives', at: order?.expectedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.order.hasValue() && this.permissions.can('wholesale.pre-season.manage')
      ? this.store.steps(this.order.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const order = this.order.hasValue() ? this.order.value() : undefined;
      return {
        title: order ? orderTitle(order) : 'Season order',
        description: order?.note,
        isPrivate: true,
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
