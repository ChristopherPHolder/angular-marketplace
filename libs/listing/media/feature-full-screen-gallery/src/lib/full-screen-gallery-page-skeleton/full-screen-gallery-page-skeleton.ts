import { Component } from '@angular/core';
import { MediaAssetSkeleton } from '@marketplace/entities/media-asset/ui';

/** Keeps the place free while the newest load. */
@Component({
  selector: 'listing-full-screen-gallery-page-skeleton',
  imports: [MediaAssetSkeleton],
  template: `<entity-media-asset-skeleton like="card" [count]="3" />`,
})
export class FullScreenGalleryPageSkeleton {}
