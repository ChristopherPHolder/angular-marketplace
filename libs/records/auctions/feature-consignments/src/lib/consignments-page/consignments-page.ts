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
  ConsignmentLoader,
  ConsignmentRepository,
} from '@marketplace/entities/consignment/data-access';
import {
  CONSIGNMENT_STATUSES,
  ConsignmentDraft,
} from '@marketplace/entities/consignment/model';
import {
  ConsignmentWays,
  ConsignmentRow,
} from '@marketplace/entities/consignment/ui';

/** Every record of this kind: consignments. */
@Component({
  selector: 'records-consignments-page',
  imports: [
    Alert,
    ConsignmentRow,
    ConsignmentWays,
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
  templateUrl: './consignments-page.html',
  styleUrl: './consignments-page.scss',
})
export class ConsignmentsPage {
  private readonly repository = inject(ConsignmentRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-receivedAt',
    filters: ['status'],
  });
  protected readonly list = inject(ConsignmentLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: '-receivedAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: CONSIGNMENT_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Consignments',
      description: 'Every record of this kind: consignments.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<ConsignmentDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
