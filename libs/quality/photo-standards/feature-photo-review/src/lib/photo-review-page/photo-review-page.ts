import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  MediaAsset,
  MediaAssetStatus,
  mediaAssetTitle,
} from '@marketplace/entities/media-asset/model';
import {
  MediaAssetHighlight,
  MediaAssetInspector,
  MediaAssetLabel,
  MediaAssetTile,
  MediaAssetTitlePipe,
} from '@marketplace/entities/media-asset/ui';
import { PhotoStandardsStore } from '@marketplace/quality/photo-standards/data-access';
import { PhotoReviewPageFacts } from '../photo-review-page-facts/photo-review-page-facts';
import { PhotoReviewPageMedia } from '../photo-review-page-media/photo-review-page-media';

/** The picture and what is wrong or right. */
@Component({
  selector: 'quality-photo-review-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    MediaAssetHighlight,
    MediaAssetInspector,
    MediaAssetLabel,
    MediaAssetTile,
    MediaAssetTitlePipe,
    NextSteps,
    PageLayout,
    PhotoReviewPageFacts,
    PhotoReviewPageMedia,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './photo-review-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class PhotoReviewPage {
  private readonly store = inject(PhotoStandardsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('quality.photo-standards.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly mediaAsset = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.mediaAsset.hasValue() &&
    this.permissions.can('quality.photo-standards.manage')
      ? this.store.steps(this.mediaAsset.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const mediaAsset = this.mediaAsset.hasValue()
        ? this.mediaAsset.value()
        : undefined;
      return {
        title: mediaAsset ? mediaAssetTitle(mediaAsset) : 'Photo review',
        description: 'The picture and what is wrong or right.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: MediaAssetStatus): Promise<void> {
    const mediaAsset = this.mediaAsset.value();
    if (!mediaAsset) return;
    await this.moving.run(async () =>
      this.mediaAsset.set(await this.store.move(mediaAsset, status)),
    );
  }
  protected async save(changes: Partial<MediaAsset>): Promise<void> {
    const mediaAsset = this.mediaAsset.value();
    if (!mediaAsset) return;
    await this.saving.run(async () =>
      this.mediaAsset.set(await this.store.change(mediaAsset.id, changes)),
    );
  }
}
