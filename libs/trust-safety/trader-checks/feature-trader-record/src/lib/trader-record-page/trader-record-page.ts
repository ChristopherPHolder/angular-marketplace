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
  Seller,
  SellerStatus,
  sellerTitle,
} from '@marketplace/entities/seller/model';
import {
  SellerCard,
  SellerHighlight,
  SellerInspector,
  SellerLabel,
  SellerTitlePipe,
} from '@marketplace/entities/seller/ui';
import { TraderChecksStore } from '@marketplace/trust-safety/trader-checks/data-access';
import { TraderRecordPageFacts } from '../trader-record-page-facts/trader-record-page-facts';
import { TraderRecordPageStory } from '../trader-record-page-story/trader-record-page-story';

/** Name, registration, contact and the proof on file. */
@Component({
  selector: 'trust-safety-trader-record-page',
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
    SellerCard,
    SellerHighlight,
    SellerInspector,
    SellerLabel,
    SellerTitlePipe,
    Slot,
    TextPipe,
    TraderRecordPageFacts,
    TraderRecordPageStory,
  ],
  templateUrl: './trader-record-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class TraderRecordPage {
  private readonly store = inject(TraderChecksStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('trust-safety.trader-checks.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly seller = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.seller.hasValue() &&
    this.permissions.can('trust-safety.trader-checks.manage')
      ? this.store.steps(this.seller.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const seller = this.seller.hasValue() ? this.seller.value() : undefined;
      return {
        title: seller ? sellerTitle(seller) : 'Trader record',
        description: seller?.about,
        isPrivate: true,
      };
    });
  }

  protected async move(status: SellerStatus): Promise<void> {
    const seller = this.seller.value();
    if (!seller) return;
    await this.moving.run(async () =>
      this.seller.set(await this.store.move(seller, status)),
    );
  }
  protected async save(changes: Partial<Seller>): Promise<void> {
    const seller = this.seller.value();
    if (!seller) return;
    await this.saving.run(async () =>
      this.seller.set(await this.store.change(seller.id, changes)),
    );
  }
}
