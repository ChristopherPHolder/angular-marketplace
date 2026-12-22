import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton } from '@marketplace/design-system/skeleton';

/** Two shapes, because the others are below the second. */
@Component({
  selector: 'layout-overlap-skeleton',
  imports: [Skeleton, TextPipe],
  template: `
    <div role="group" aria-busy="true" [attr.aria-label]="'Loading' | text">
      <ds-skeleton shape="block" height="var(--height)" />
      @if (count() > 1) {
        <ds-skeleton class="on-top" shape="block" height="var(--height)" />
      }
    </div>
  `,
  styleUrl: './overlap-skeleton.scss',
})
export class OverlapSkeleton {
  readonly count = input(2);
}
