import { Component, computed, inject } from '@angular/core';
import { OrderListsStore } from '@marketplace/business/order-lists/data-access';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Collection,
  CollectionStatus,
  collectionTitle,
} from '@marketplace/entities/collection/model';
import {
  CollectionHighlight,
  CollectionInspector,
  CollectionLabel,
  CollectionTitlePipe,
} from '@marketplace/entities/collection/ui';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { OrderListPageFacts } from '../order-list-page-facts/order-list-page-facts';
import { OrderListPageStory } from '../order-list-page-story/order-list-page-story';

const ACTIONS: readonly MenuAction[] = [
  { name: 'bag.add', label: 'Add to bag', icon: 'bag', isMain: true },
];

/** What is on it, and who keeps it. */
@Component({
  selector: 'business-order-list-page',
  imports: [
    ActionsMenu,
    Alert,
    CollectionHighlight,
    CollectionInspector,
    CollectionLabel,
    CollectionTitlePipe,
    ListingCollection,
    LoadFailure,
    LoadingState,
    NextSteps,
    OrderListPageFacts,
    OrderListPageStory,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './order-list-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class OrderListPage {
  private readonly store = inject(OrderListsStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly collection = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  protected readonly actions = ACTIONS;

  protected readonly steps = computed(() =>
    this.collection.hasValue() ? this.store.steps(this.collection.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const collection = this.collection.hasValue()
        ? this.collection.value()
        : undefined;
      return {
        title: collection ? collectionTitle(collection) : 'Order list',
        description: collection?.description,
        isPrivate: true,
      };
    });
  }

  protected async move(status: CollectionStatus): Promise<void> {
    const collection = this.collection.value();
    if (!collection) return;
    await this.moving.run(async () =>
      this.collection.set(await this.store.move(collection, status)),
    );
  }
  protected async save(changes: Partial<Collection>): Promise<void> {
    const collection = this.collection.value();
    if (!collection) return;
    await this.saving.run(async () =>
      this.collection.set(await this.store.change(collection.id, changes)),
    );
  }
}
