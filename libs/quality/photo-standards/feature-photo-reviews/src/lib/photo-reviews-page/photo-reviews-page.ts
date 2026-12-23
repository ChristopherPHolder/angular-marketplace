import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { sharedSteps } from '@marketplace/core/processes/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  BulkActions,
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import {
  ListFilter,
  NOTHING_SELECTED,
  Selection,
} from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  MEDIA_ASSET_KIND_OPTIONS,
  MEDIA_ASSET_STATUSES,
  MediaAssetStatus,
} from '@marketplace/entities/media-asset/model';
import { MediaAssetWays } from '@marketplace/entities/media-asset/ui';
import { PhotoStandardsStore } from '@marketplace/quality/photo-standards/data-access';
import { PhotoReviewsPageTable } from '../photo-reviews-page-table/photo-reviews-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-uploadedAt', label: 'Newest first' },
  { value: 'uploadedAt', label: 'Oldest first' },
  { value: '-bytes', label: 'Size: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: MEDIA_ASSET_STATUSES,
    isMain: true,
  },
  { name: 'kind', label: 'Kind', options: MEDIA_ASSET_KIND_OPTIONS },
];

/** Pictures to check. */
@Component({
  selector: 'quality-photo-reviews-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MediaAssetWays,
    PageHeading,
    PageLayout,
    PhotoReviewsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './photo-reviews-page.html',
})
export class PhotoReviewsPage {
  private readonly store = inject(PhotoStandardsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('quality.photo-standards.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-uploadedAt',
    filters: ['status', 'kind'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);
  protected readonly chosenOnes = computed(() =>
    this.list.hasValue()
      ? this.list.value().items.filter(({ id }) => this.chosen().has(id))
      : [],
  );
  protected readonly steps = computed(() =>
    sharedSteps(this.chosenOnes(), (one) => this.store.steps(one)),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Photo reviews',
      description: 'Pictures to check.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: MediaAssetStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps(one).some(({ value }) => value === status),
    );
    const isDone = await this.work.run(() =>
      Promise.all(possible.map((one) => this.store.move(one, status))),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
  protected moveThese(
    ids: readonly string[],
    status: MediaAssetStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
