import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton } from '@marketplace/design-system/skeleton';

/** Holds the place of a pair of which one stays in view while its widgets load. */
@Component({
  selector: 'layout-sticky-pair-skeleton',
  imports: [Skeleton, TextPipe],
  template: `
    <div role="group" aria-busy="true" [attr.aria-label]="'Loading' | text">
      <div class="shapes" aria-hidden="true">
        @for (shape of shapes(); track shape) {
          <ds-skeleton class="shape" shape="block" height="var(--height)" />
        }
      </div>
    </div>
  `,
  styleUrl: './sticky-pair-skeleton.scss',
})
export class StickyPairSkeleton {
  readonly count = input(3);

  protected readonly shapes = computed(() => [...Array(this.count()).keys()]);
}
