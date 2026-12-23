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
  StoragePlace,
  StoragePlaceStatus,
  storagePlaceTitle,
} from '@marketplace/entities/storage-place/model';
import {
  StoragePlaceHighlight,
  StoragePlaceInspector,
  StoragePlaceLabel,
  StoragePlaceTile,
  StoragePlaceTitlePipe,
} from '@marketplace/entities/storage-place/ui';
import { PlacesStore } from '@marketplace/warehouse/places/data-access';
import { StoragePlacePageFacts } from '../storage-place-page-facts/storage-place-page-facts';

/** What lies here, how much room is left, and what to watch out for. */
@Component({
  selector: 'warehouse-storage-place-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    StoragePlaceHighlight,
    StoragePlaceInspector,
    StoragePlaceLabel,
    StoragePlacePageFacts,
    StoragePlaceTile,
    StoragePlaceTitlePipe,
    TextPipe,
  ],
  templateUrl: './storage-place-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class StoragePlacePage {
  private readonly store = inject(PlacesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('warehouse.places.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly storagePlace = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.storagePlace.hasValue() &&
    this.permissions.can('warehouse.places.manage')
      ? this.store.steps(this.storagePlace.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const storagePlace = this.storagePlace.hasValue()
        ? this.storagePlace.value()
        : undefined;
      return {
        title: storagePlace ? storagePlaceTitle(storagePlace) : 'Storage place',
        description:
          'What lies here, how much room is left, and what to watch out for.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: StoragePlaceStatus): Promise<void> {
    const storagePlace = this.storagePlace.value();
    if (!storagePlace) return;
    await this.moving.run(async () =>
      this.storagePlace.set(await this.store.move(storagePlace, status)),
    );
  }
  protected async save(changes: Partial<StoragePlace>): Promise<void> {
    const storagePlace = this.storagePlace.value();
    if (!storagePlace) return;
    await this.saving.run(async () =>
      this.storagePlace.set(await this.store.change(storagePlace.id, changes)),
    );
  }
}
