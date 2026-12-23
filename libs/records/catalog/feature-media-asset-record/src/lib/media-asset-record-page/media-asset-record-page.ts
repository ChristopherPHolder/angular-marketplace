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
  MediaAssetLoader,
  MediaAssetRepository,
} from '@marketplace/entities/media-asset/data-access';
import {
  MediaAsset,
  MediaAssetDraft,
} from '@marketplace/entities/media-asset/model';
import {
  MediaAssetCard,
  MediaAssetHighlight,
  MediaAssetInspector,
  MediaAssetLabel,
  MediaAssetTile,
  MediaAssetTitlePipe,
} from '@marketplace/entities/media-asset/ui';

/** One record: file, the way it looks across the market. */
@Component({
  selector: 'records-media-asset-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    MediaAssetCard,
    MediaAssetHighlight,
    MediaAssetInspector,
    MediaAssetLabel,
    MediaAssetTile,
    MediaAssetTitlePipe,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './media-asset-record-page.html',
  styleUrl: './media-asset-record-page.scss',
})
export class MediaAssetRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(MediaAssetRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.catalog.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(MediaAssetLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'File',
      description: 'One record: file.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<MediaAsset>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<MediaAssetDraft>),
    );
    this.record.reload();
  }
}
