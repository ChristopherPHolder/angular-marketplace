import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { Lot, LotStatus, lotTitle } from '@marketplace/entities/lot/model';
import {
  LotHighlight,
  LotInspector,
  LotLabel,
  LotTitlePipe,
} from '@marketplace/entities/lot/ui';
import { LotsStore } from '@marketplace/saleroom/lots/data-access';
import { LotPageFacts } from '../lot-page-facts/lot-page-facts';
import { LotPageStory } from '../lot-page-story/lot-page-story';

/** The description, the estimate and the bids so far. */
@Component({
  selector: 'saleroom-lot-page',
  imports: [
    ActionsMenu,
    Alert,
    ListingCollection,
    LoadFailure,
    LoadingState,
    LotHighlight,
    LotInspector,
    LotLabel,
    LotPageFacts,
    LotPageStory,
    LotTitlePipe,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './lot-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class LotPage {
  private readonly store = inject(LotsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('saleroom.lots.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly lot = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  protected readonly steps = computed(() =>
    this.lot.hasValue() && this.permissions.can('saleroom.lots.manage')
      ? this.store.steps(this.lot.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const lot = this.lot.hasValue() ? this.lot.value() : undefined;
      return {
        title: lot ? lotTitle(lot) : 'Lot',
        description: lot?.description,
        isPrivate: true,
      };
    });
  }

  protected async move(status: LotStatus): Promise<void> {
    const lot = this.lot.value();
    if (!lot) return;
    await this.moving.run(async () =>
      this.lot.set(await this.store.move(lot, status)),
    );
  }
  protected async save(changes: Partial<Lot>): Promise<void> {
    const lot = this.lot.value();
    if (!lot) return;
    await this.saving.run(async () =>
      this.lot.set(await this.store.change(lot.id, changes)),
    );
  }
}
