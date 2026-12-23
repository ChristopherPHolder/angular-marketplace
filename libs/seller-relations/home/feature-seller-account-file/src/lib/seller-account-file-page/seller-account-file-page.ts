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
import { HomeStore } from '@marketplace/seller-relations/home/data-access';
import { SellerAccountFilePageFacts } from '../seller-account-file-page-facts/seller-account-file-page-facts';
import { SellerAccountFilePageStory } from '../seller-account-file-page-story/seller-account-file-page-story';

/** Contacts, sales and notes on one seller. */
@Component({
  selector: 'seller-relations-seller-account-file-page',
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
    SellerAccountFilePageFacts,
    SellerAccountFilePageStory,
    SellerCard,
    SellerHighlight,
    SellerInspector,
    SellerLabel,
    SellerTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './seller-account-file-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class SellerAccountFilePage {
  private readonly store = inject(HomeStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('seller-relations.home.manage'),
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
    this.permissions.can('seller-relations.home.manage')
      ? this.store.steps(this.seller.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const seller = this.seller.hasValue() ? this.seller.value() : undefined;
      return {
        title: seller ? sellerTitle(seller) : 'Seller account file',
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
