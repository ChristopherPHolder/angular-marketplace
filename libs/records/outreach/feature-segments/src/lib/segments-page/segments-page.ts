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
  SegmentLoader,
  SegmentRepository,
} from '@marketplace/entities/segment/data-access';
import {
  SEGMENT_STATUSES,
  SegmentDraft,
} from '@marketplace/entities/segment/model';
import { SegmentWays, SegmentRow } from '@marketplace/entities/segment/ui';

/** Every record of this kind: segments. */
@Component({
  selector: 'records-segments-page',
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
    SegmentRow,
    SegmentWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './segments-page.html',
  styleUrl: './segments-page.scss',
})
export class SegmentsPage {
  private readonly repository = inject(SegmentRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.outreach.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly list = inject(SegmentLoader).list(this.address.request);
  protected readonly orders = [{ value: 'name', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: SEGMENT_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Segments',
      description: 'Every record of this kind: segments.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<SegmentDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
