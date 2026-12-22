import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** As many fields as come, for widgets that show the form later. */
@Component({
  selector: 'listing-book-a-viewing-page-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `<ds-skeleton-group [label]="'Loading' | text">
    @for (field of fields; track field) {
      <ds-skeleton width="30%" />
      <ds-skeleton shape="block" height="2.75rem" />
    }
  </ds-skeleton-group>`,
  styles: `
    ds-skeleton {
      display: block;
      margin-block-end: calc(var(--space) * 3);
    }
  `,
})
export class BookAViewingPageSkeleton {
  protected readonly fields = [1, 2, 3, 4];
}
