import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton } from '@marketplace/design-system/skeleton';

/** Holds the place of scroll scenes while its widgets load. */
@Component({
  selector: 'layout-scroll-scenes-skeleton',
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
  styleUrl: './scroll-scenes-skeleton.scss',
})
export class ScrollScenesSkeleton {
  readonly count = input(2);

  protected readonly shapes = computed(() => [...Array(this.count()).keys()]);
}
