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
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  StockMovement,
  StockMovementStatus,
  stockMovementTitle,
} from '@marketplace/entities/stock-movement/model';
import {
  StockMovementHighlight,
  StockMovementInspector,
  StockMovementLabel,
  StockMovementTile,
  StockMovementTitlePipe,
} from '@marketplace/entities/stock-movement/ui';
import { BatchTracingStore } from '@marketplace/quality/batch-tracing/data-access';
import { BatchRecordPageFacts } from '../batch-record-page-facts/batch-record-page-facts';
import { BatchRecordPageStory } from '../batch-record-page-story/batch-record-page-story';

/** Quantity, places and dates. */
@Component({
  selector: 'quality-batch-record-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    BatchRecordPageFacts,
    BatchRecordPageStory,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    StockMovementHighlight,
    StockMovementInspector,
    StockMovementLabel,
    StockMovementTile,
    StockMovementTitlePipe,
    TextPipe,
  ],
  templateUrl: './batch-record-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class BatchRecordPage {
  private readonly store = inject(BatchTracingStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('quality.batch-tracing.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly stockMovement = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.stockMovement.hasValue() &&
    this.permissions.can('quality.batch-tracing.manage')
      ? this.store.steps(this.stockMovement.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const stockMovement = this.stockMovement.hasValue()
        ? this.stockMovement.value()
        : undefined;
      return {
        title: stockMovement
          ? stockMovementTitle(stockMovement)
          : 'Batch record',
        description: stockMovement?.reason,
        isPrivate: true,
      };
    });
  }

  protected async move(status: StockMovementStatus): Promise<void> {
    const stockMovement = this.stockMovement.value();
    if (!stockMovement) return;
    await this.moving.run(async () =>
      this.stockMovement.set(await this.store.move(stockMovement, status)),
    );
  }
  protected async save(changes: Partial<StockMovement>): Promise<void> {
    const stockMovement = this.stockMovement.value();
    if (!stockMovement) return;
    await this.saving.run(async () =>
      this.stockMovement.set(
        await this.store.change(stockMovement.id, changes),
      ),
    );
  }
}
