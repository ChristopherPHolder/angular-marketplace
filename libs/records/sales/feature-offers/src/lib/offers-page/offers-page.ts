import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  OfferLoader,
  OfferRepository,
} from '@marketplace/entities/offer/data-access';
import { OFFER_STATUSES, OfferDraft } from '@marketplace/entities/offer/model';
import { OfferWays, OfferCard } from '@marketplace/entities/offer/ui';

/** Every record of this kind: offers. */
@Component({
  selector: 'records-offers-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    OfferCard,
    OfferWays,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './offers-page.html',
  styleUrl: './offers-page.scss',
})
export class OffersPage {
  private readonly repository = inject(OfferRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.sales.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-madeAt',
    filters: ['status'],
  });
  protected readonly list = inject(OfferLoader).list(this.address.request);
  protected readonly orders = [{ value: '-madeAt', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: OFFER_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Offers',
      description: 'Every record of this kind: offers.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<OfferDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
