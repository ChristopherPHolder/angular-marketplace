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
  GuideLoader,
  GuideRepository,
} from '@marketplace/entities/guide/data-access';
import { GUIDE_STATUSES, GuideDraft } from '@marketplace/entities/guide/model';
import { GuideWays, GuideRow } from '@marketplace/entities/guide/ui';

/** Every record of this kind: guides. */
@Component({
  selector: 'records-guides-page',
  imports: [
    Alert,
    ErrorMessage,
    GuideRow,
    GuideWays,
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
  templateUrl: './guides-page.html',
  styleUrl: './guides-page.scss',
})
export class GuidesPage {
  private readonly repository = inject(GuideRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.catalog.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    filters: ['status'],
  });
  protected readonly list = inject(GuideLoader).list(this.address.request);
  protected readonly orders = [{ value: '-publishedAt', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: GUIDE_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Guides',
      description: 'Every record of this kind: guides.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<GuideDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
