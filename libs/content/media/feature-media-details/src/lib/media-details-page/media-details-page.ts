import { Component, computed, inject } from '@angular/core';
import { MediaStore } from '@marketplace/content/media/data-access';
import { MediaPlayer } from '@marketplace/content/media/ui';
import { LeaveQuestion } from '@marketplace/core/editor/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  Navigation,
  injectRouteId,
} from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  MEDIA_ASSET_KIND,
  MediaAsset,
  MediaAssetDraft,
} from '@marketplace/entities/media-asset/model';
import { FileForm } from '../file-form/file-form';
import { FileSteps } from '../file-steps/file-steps';
import { FileUse } from '../file-use/file-use';

/** One file: what it shows, what it is called, and who uses it. */
@Component({
  selector: 'content-media-details-page',
  imports: [
    Alert,
    FileForm,
    FileSteps,
    FileUse,
    KindLabel,
    LeaveQuestion,
    LoadFailure,
    LoadingState,
    MarketLink,
    MediaPlayer,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './media-details-page.html',
  styleUrl: './media-details-page.scss',
})
export class MediaDetailsPage {
  protected readonly mediaAssetKind = MEDIA_ASSET_KIND;
  protected readonly id = injectRouteId();
  private readonly store = inject(MediaStore);
  private readonly navigation = inject(Navigation);
  private readonly permissions = inject(Permissions);

  protected readonly file = this.store.file(this.id);
  private readonly folders = this.store.folders();
  private readonly shown = computed(() =>
    this.file.hasValue() ? this.file.value() : undefined,
  );
  private readonly found = this.store.articlesWith(this.shown);
  protected readonly articles = computed(() =>
    this.found.hasValue() ? this.found.value() : undefined,
  );
  protected readonly folderNames = computed(() =>
    (this.folders.hasValue() ? this.folders.value() : []).map(
      ({ name }) => name,
    ),
  );
  protected readonly canManage = computed(() =>
    this.permissions.can('content.media.manage'),
  );
  protected readonly work = new Attempt();

  constructor() {
    describePage(() => ({
      title: this.shown()?.name ?? 'File',
      description: 'What a file shows, and who uses it.',
      isPrivate: true,
    }));
  }

  protected change(changes: Partial<MediaAssetDraft>): void {
    void this.work.run(() => this.store.change(this.id(), changes));
  }

  protected restore({ original }: MediaAsset): void {
    if (original) this.change({ picture: original });
  }

  protected async remove(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.id()))) {
      await this.navigation.open('content/media', { replaceUrl: true });
    }
  }
}
