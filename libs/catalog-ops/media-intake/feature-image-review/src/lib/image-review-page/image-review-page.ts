import { Component, computed, inject } from '@angular/core';
import { MediaIntakeStore } from '@marketplace/catalog-ops/media-intake/data-access';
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
import { ImageReviewPageFacts } from '../image-review-page-facts/image-review-page-facts';
import { ImageReviewPageMedia } from '../image-review-page-media/image-review-page-media';

/** The picture, its quality and where it is used. */
@Component({
  selector: 'catalog-ops-image-review-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    ImageReviewPageFacts,
    ImageReviewPageMedia,
    LoadFailure,
    LoadingState,
    MediaAssetHighlight,
    MediaAssetInspector,
    MediaAssetLabel,
    MediaAssetTile,
    MediaAssetTitlePipe,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './image-review-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ImageReviewPage {
  private readonly store = inject(MediaIntakeStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('catalog-ops.media-intake.manage'),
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
    this.permissions.can('catalog-ops.media-intake.manage')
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
        title: mediaAsset ? mediaAssetTitle(mediaAsset) : 'Image review',
        description: 'The picture, its quality and where it is used.',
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
