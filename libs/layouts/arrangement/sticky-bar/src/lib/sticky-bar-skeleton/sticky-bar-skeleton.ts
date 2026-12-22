import { Component, computed, input } from '@angular/core';
import { Screen } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Holds the place of a sticky bar while its widgets load. */
@Component({
  selector: 'layout-sticky-bar-skeleton',
  imports: [TextPipe],
  template: `
    <div role="group" aria-busy="true" [attr.aria-label]="'Loading' | text">
      <div
        class="shapes"
        [class.phone]="screen() === 'phone'"
        aria-hidden="true"
      >
        @for (shape of shapes(); track shape) {
          <div class="shape"></div>
        }
      </div>
    </div>
  `,
  styleUrl: './sticky-bar-skeleton.scss',
})
export class StickyBarSkeleton {
  readonly screen = input<Screen>('desktop');
  readonly count = input(1);

  protected readonly shapes = computed(() =>
    Array.from({ length: this.count() }, (_, index) => index),
  );
}
