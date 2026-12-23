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
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import { QUOTE_STATUSES, QuoteDraft } from '@marketplace/entities/quote/model';
import { QuoteWays, QuoteRow } from '@marketplace/entities/quote/ui';

/** Every record of this kind: quotes. */
@Component({
  selector: 'records-quotes-page',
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
    QuoteRow,
    QuoteWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './quotes-page.html',
  styleUrl: './quotes-page.scss',
})
export class QuotesPage {
  private readonly repository = inject(QuoteRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.sales.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'total',
    filters: ['status'],
  });
  protected readonly list = inject(QuoteLoader).list(this.address.request);
  protected readonly orders = [{ value: 'total', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: QUOTE_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Quotes',
      description: 'Every record of this kind: quotes.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<QuoteDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
