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
  PartnerLoader,
  PartnerRepository,
} from '@marketplace/entities/partner/data-access';
import {
  PARTNER_STATUSES,
  PartnerDraft,
} from '@marketplace/entities/partner/model';
import { PartnerWays, PartnerRow } from '@marketplace/entities/partner/ui';

/** Every record of this kind: partners. */
@Component({
  selector: 'records-partners-page',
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
    PartnerRow,
    PartnerWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './partners-page.html',
  styleUrl: './partners-page.scss',
})
export class PartnersPage {
  private readonly repository = inject(PartnerRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.people.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly list = inject(PartnerLoader).list(this.address.request);
  protected readonly orders = [{ value: 'name', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: PARTNER_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Partners',
      description: 'Every record of this kind: partners.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<PartnerDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
