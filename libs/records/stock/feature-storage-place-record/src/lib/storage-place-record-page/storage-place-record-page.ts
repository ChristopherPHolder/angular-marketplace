import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  StoragePlaceLoader,
  StoragePlaceRepository,
} from '@marketplace/entities/storage-place/data-access';
import {
  StoragePlace,
  StoragePlaceDraft,
} from '@marketplace/entities/storage-place/model';
import {
  StoragePlaceCard,
  StoragePlaceHighlight,
  StoragePlaceInspector,
  StoragePlaceLabel,
  StoragePlaceTile,
  StoragePlaceTitlePipe,
} from '@marketplace/entities/storage-place/ui';

/** One record: storage place, the way it looks across the market. */
@Component({
  selector: 'records-storage-place-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    StoragePlaceCard,
    StoragePlaceHighlight,
    StoragePlaceInspector,
    StoragePlaceLabel,
    StoragePlaceTile,
    StoragePlaceTitlePipe,
    TextPipe,
  ],
  templateUrl: './storage-place-record-page.html',
  styleUrl: './storage-place-record-page.scss',
})
export class StoragePlaceRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(StoragePlaceRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.stock.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(StoragePlaceLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Storage place',
      description: 'One record: storage place.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<StoragePlace>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<StoragePlaceDraft>),
    );
    this.record.reload();
  }
}
