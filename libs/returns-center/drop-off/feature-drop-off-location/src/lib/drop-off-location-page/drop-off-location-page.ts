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
  Store,
  StoreStatus,
  storeTitle,
} from '@marketplace/entities/store/model';
import {
  StoreHighlight,
  StoreInspector,
  StoreLabel,
  StoreTile,
  StoreTitlePipe,
} from '@marketplace/entities/store/ui';
import { DropOffStore } from '@marketplace/returns-center/drop-off/data-access';
import { DropOffLocationPageFacts } from '../drop-off-location-page-facts/drop-off-location-page-facts';
import { DropOffLocationPageStory } from '../drop-off-location-page-story/drop-off-location-page-story';

/** Hours, services and parcels taken lately. */
@Component({
  selector: 'returns-center-drop-off-location-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    DropOffLocationPageFacts,
    DropOffLocationPageStory,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    StoreHighlight,
    StoreInspector,
    StoreLabel,
    StoreTile,
    StoreTitlePipe,
    TextPipe,
  ],
  templateUrl: './drop-off-location-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class DropOffLocationPage {
  private readonly store = inject(DropOffStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('returns-center.drop-off.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly shop = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.shop.hasValue() &&
    this.permissions.can('returns-center.drop-off.manage')
      ? this.store.steps(this.shop.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const shop = this.shop.hasValue() ? this.shop.value() : undefined;
      return {
        title: shop ? storeTitle(shop) : 'Drop-off location',
        description: shop?.note,
        isPrivate: true,
      };
    });
  }

  protected async move(status: StoreStatus): Promise<void> {
    const shop = this.shop.value();
    if (!shop) return;
    await this.moving.run(async () =>
      this.shop.set(await this.store.move(shop, status)),
    );
  }
  protected async save(changes: Partial<Store>): Promise<void> {
    const shop = this.shop.value();
    if (!shop) return;
    await this.saving.run(async () =>
      this.shop.set(await this.store.change(shop.id, changes)),
    );
  }
}
