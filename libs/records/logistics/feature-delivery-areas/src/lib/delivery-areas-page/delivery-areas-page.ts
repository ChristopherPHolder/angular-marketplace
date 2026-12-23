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
  DeliveryAreaLoader,
  DeliveryAreaRepository,
} from '@marketplace/entities/delivery-area/data-access';
import {
  DELIVERY_AREA_STATUSES,
  DeliveryAreaDraft,
} from '@marketplace/entities/delivery-area/model';
import {
  DeliveryAreaWays,
  DeliveryAreaRow,
} from '@marketplace/entities/delivery-area/ui';

/** Every record of this kind: delivery areas. */
@Component({
  selector: 'records-delivery-areas-page',
  imports: [
    Alert,
    DeliveryAreaRow,
    DeliveryAreaWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './delivery-areas-page.html',
  styleUrl: './delivery-areas-page.scss',
})
export class DeliveryAreasPage {
  private readonly repository = inject(DeliveryAreaRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.logistics.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly list = inject(DeliveryAreaLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: 'name', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: DELIVERY_AREA_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Delivery areas',
      description: 'Every record of this kind: delivery areas.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<DeliveryAreaDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
