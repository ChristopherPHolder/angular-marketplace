import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton } from '@marketplace/design-system/skeleton';

/** Holds the place of an even grid while its widgets load. */
@Component({
  selector: 'layout-even-grid-skeleton',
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
  styleUrl: './even-grid-skeleton.scss',
})
export class EvenGridSkeleton {
  readonly count = input(8);

  protected readonly shapes = computed(() => [...Array(this.count()).keys()]);
}
