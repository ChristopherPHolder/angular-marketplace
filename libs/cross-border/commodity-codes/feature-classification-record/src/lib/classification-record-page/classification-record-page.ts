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
import { CommodityCodesStore } from '@marketplace/cross-border/commodity-codes/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Item, ItemStatus, itemTitle } from '@marketplace/entities/item/model';
import {
  ItemHighlight,
  ItemInspector,
  ItemLabel,
  ItemTile,
  ItemTitlePipe,
} from '@marketplace/entities/item/ui';
import { ClassificationRecordPageFacts } from '../classification-record-page-facts/classification-record-page-facts';
import { ClassificationRecordPageStory } from '../classification-record-page-story/classification-record-page-story';

/** The code, who chose it and the reasoning. */
@Component({
  selector: 'cross-border-classification-record-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    ClassificationRecordPageFacts,
    ClassificationRecordPageStory,
    Each,
    ItemHighlight,
    ItemInspector,
    ItemLabel,
    ItemTile,
    ItemTitlePipe,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './classification-record-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ClassificationRecordPage {
  private readonly store = inject(CommodityCodesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('cross-border.commodity-codes.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly item = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.item.hasValue() &&
    this.permissions.can('cross-border.commodity-codes.manage')
      ? this.store.steps(this.item.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const item = this.item.hasValue() ? this.item.value() : undefined;
      return {
        title: item ? itemTitle(item) : 'Classification record',
        description: item?.description,
        isPrivate: true,
      };
    });
  }

  protected async move(status: ItemStatus): Promise<void> {
    const item = this.item.value();
    if (!item) return;
    await this.moving.run(async () =>
      this.item.set(await this.store.move(item, status)),
    );
  }
  protected async save(changes: Partial<Item>): Promise<void> {
    const item = this.item.value();
    if (!item) return;
    await this.saving.run(async () =>
      this.item.set(await this.store.change(item.id, changes)),
    );
  }
}
