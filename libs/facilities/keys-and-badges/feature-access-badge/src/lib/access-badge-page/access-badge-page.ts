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
  Asset,
  AssetStatus,
  assetTitle,
} from '@marketplace/entities/asset/model';
import {
  AssetHighlight,
  AssetInspector,
  AssetLabel,
  AssetTile,
  AssetTitlePipe,
} from '@marketplace/entities/asset/ui';
import { KeysAndBadgesStore } from '@marketplace/facilities/keys-and-badges/data-access';
import { AccessBadgePageFacts } from '../access-badge-page-facts/access-badge-page-facts';

/** Holder, doors and history. */
@Component({
  selector: 'facilities-access-badge-page',
  imports: [
    AccessBadgePageFacts,
    ActionsMenu,
    Alert,
    Arrangement,
    AssetHighlight,
    AssetInspector,
    AssetLabel,
    AssetTile,
    AssetTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './access-badge-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class AccessBadgePage {
  private readonly store = inject(KeysAndBadgesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('facilities.keys-and-badges.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly asset = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.asset.hasValue() &&
    this.permissions.can('facilities.keys-and-badges.manage')
      ? this.store.steps(this.asset.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const asset = this.asset.hasValue() ? this.asset.value() : undefined;
      return {
        title: asset ? assetTitle(asset) : 'Access badge',
        description: 'Holder, doors and history.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: AssetStatus): Promise<void> {
    const asset = this.asset.value();
    if (!asset) return;
    await this.moving.run(async () =>
      this.asset.set(await this.store.move(asset, status)),
    );
  }
  protected async save(changes: Partial<Asset>): Promise<void> {
    const asset = this.asset.value();
    if (!asset) return;
    await this.saving.run(async () =>
      this.asset.set(await this.store.change(asset.id, changes)),
    );
  }
}
