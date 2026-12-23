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
  PayoutLoader,
  PayoutRepository,
} from '@marketplace/entities/payout/data-access';
import {
  PAYOUT_STATUSES,
  PayoutDraft,
} from '@marketplace/entities/payout/model';
import { PayoutWays, PayoutCard } from '@marketplace/entities/payout/ui';

/** Every record of this kind: payouts. */
@Component({
  selector: 'records-payouts-page',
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
    PayoutCard,
    PayoutWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './payouts-page.html',
  styleUrl: './payouts-page.scss',
})
export class PayoutsPage {
  private readonly repository = inject(PayoutRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.money.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-createdAt',
    filters: ['status'],
  });
  protected readonly list = inject(PayoutLoader).list(this.address.request);
  protected readonly orders = [{ value: '-createdAt', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: PAYOUT_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Payouts',
      description: 'Every record of this kind: payouts.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<PayoutDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
