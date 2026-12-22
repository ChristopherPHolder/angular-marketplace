import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** The shape of the page while it loads. */
@Component({
  selector: 'insights-listing-visibility-page-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `<ds-skeleton-group [label]="'Loading' | text">
    <ds-skeleton shape="block" width="60%" height="2.25rem" />
    <ds-skeleton shape="block" width="30%" height="1.5rem" />
    <ds-skeleton [lines]="4" />
  </ds-skeleton-group>`,
  styles: `
    :host {
      display: block;
      min-block-size: 24rem;
    }
  `,
})
export class ListingVisibilityPageSkeleton {}
