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
  Collection,
  CollectionStatus,
  collectionTitle,
} from '@marketplace/entities/collection/model';
import {
  CollectionHighlight,
  CollectionInspector,
  CollectionLabel,
  CollectionTile,
  CollectionTitlePipe,
} from '@marketplace/entities/collection/ui';
import { CollectionsPlanningStore } from '@marketplace/merchandising/collections-planning/data-access';
import { PlannedCollectionPageFacts } from '../planned-collection-page-facts/planned-collection-page-facts';
import { PlannedCollectionPageStory } from '../planned-collection-page-story/planned-collection-page-story';

/** What is in it, when it opens, and how it sells. */
@Component({
  selector: 'merchandising-planned-collection-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CollectionHighlight,
    CollectionInspector,
    CollectionLabel,
    CollectionTile,
    CollectionTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    PlannedCollectionPageFacts,
    PlannedCollectionPageStory,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './planned-collection-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class PlannedCollectionPage {
  private readonly store = inject(CollectionsPlanningStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('merchandising.collections-planning.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly collection = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.collection.hasValue() &&
    this.permissions.can('merchandising.collections-planning.manage')
      ? this.store.steps(this.collection.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const collection = this.collection.hasValue()
        ? this.collection.value()
        : undefined;
      return {
        title: collection ? collectionTitle(collection) : 'Planned collection',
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
