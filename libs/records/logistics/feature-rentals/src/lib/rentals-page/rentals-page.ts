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
  RentalLoader,
  RentalRepository,
} from '@marketplace/entities/rental/data-access';
import {
  RENTAL_STATUSES,
  RentalDraft,
} from '@marketplace/entities/rental/model';
import { RentalWays, RentalRow } from '@marketplace/entities/rental/ui';

/** Every record of this kind: rentals. */
@Component({
  selector: 'records-rentals-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RentalRow,
    RentalWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './rentals-page.html',
  styleUrl: './rentals-page.scss',
})
export class RentalsPage {
  private readonly repository = inject(RentalRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.logistics.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-from',
    filters: ['status'],
  });
  protected readonly list = inject(RentalLoader).list(this.address.request);
  protected readonly orders = [{ value: '-from', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: RENTAL_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Rentals',
      description: 'Every record of this kind: rentals.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<RentalDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
