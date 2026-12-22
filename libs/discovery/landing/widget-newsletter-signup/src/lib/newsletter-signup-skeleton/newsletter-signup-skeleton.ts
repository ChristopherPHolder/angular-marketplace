import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Keeps the place free while the rest loads. */
@Component({
  selector: 'discovery-newsletter-signup-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `<ds-skeleton-group [label]="'Loading' | text">
    @for (field of [1, 2, 3]; track field) {
      <ds-skeleton width="25%" />
      <ds-skeleton shape="block" height="2.75rem" />
    }
  </ds-skeleton-group>`,
})
export class NewsletterSignupSkeleton {}
