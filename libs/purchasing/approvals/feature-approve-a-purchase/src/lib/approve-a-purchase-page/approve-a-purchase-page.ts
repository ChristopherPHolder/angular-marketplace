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
  PurchaseOrder,
  PurchaseOrderStatus,
  purchaseOrderTitle,
} from '@marketplace/entities/purchase-order/model';
import {
  PurchaseOrderHighlight,
  PurchaseOrderInspector,
  PurchaseOrderLabel,
  PurchaseOrderTile,
  PurchaseOrderTitlePipe,
} from '@marketplace/entities/purchase-order/ui';
import { ApprovalsStore } from '@marketplace/purchasing/approvals/data-access';
import { ApproveAPurchasePageFacts } from '../approve-a-purchase-page-facts/approve-a-purchase-page-facts';
import { ApproveAPurchasePageStory } from '../approve-a-purchase-page-story/approve-a-purchase-page-story';

/** What is bought, why, and what it does to the budget. */
@Component({
  selector: 'purchasing-approve-a-purchase-page',
  imports: [
    ActionsMenu,
    Alert,
    ApproveAPurchasePageFacts,
    ApproveAPurchasePageStory,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    PurchaseOrderHighlight,
    PurchaseOrderInspector,
    PurchaseOrderLabel,
    PurchaseOrderTile,
    PurchaseOrderTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './approve-a-purchase-page.html',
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
export class ApproveAPurchasePage {
  private readonly store = inject(ApprovalsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('purchasing.approvals.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly purchaseOrder = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const purchaseOrder = this.purchaseOrder.hasValue()
      ? this.purchaseOrder.value()
      : undefined;
    return [
      { label: 'Expected', at: purchaseOrder?.expectedAt },
      { label: 'Made', at: purchaseOrder?.createdAt },
      { label: 'Arrived on', at: purchaseOrder?.receivedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.purchaseOrder.hasValue() &&
    this.permissions.can('purchasing.approvals.manage')
      ? this.store.steps(this.purchaseOrder.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const purchaseOrder = this.purchaseOrder.hasValue()
        ? this.purchaseOrder.value()
        : undefined;
      return {
        title: purchaseOrder
          ? purchaseOrderTitle(purchaseOrder)
          : 'Approve a purchase',
        description: purchaseOrder?.note,
        isPrivate: true,
      };
    });
  }

  protected async move(status: PurchaseOrderStatus): Promise<void> {
    const purchaseOrder = this.purchaseOrder.value();
    if (!purchaseOrder) return;
    await this.moving.run(async () =>
      this.purchaseOrder.set(await this.store.move(purchaseOrder, status)),
    );
  }
  protected async save(changes: Partial<PurchaseOrder>): Promise<void> {
    const purchaseOrder = this.purchaseOrder.value();
    if (!purchaseOrder) return;
    await this.saving.run(async () =>
      this.purchaseOrder.set(
        await this.store.change(purchaseOrder.id, changes),
      ),
    );
  }
}
