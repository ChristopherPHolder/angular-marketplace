import { Component, computed, input } from '@angular/core';
import { Screen } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Holds the place of an even grid while its widgets load. */
@Component({
  selector: 'layout-even-grid-skeleton',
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
  styleUrl: './even-grid-skeleton.scss',
})
export class EvenGridSkeleton {
  readonly screen = input<Screen>('desktop');
  readonly count = input(8);

  protected readonly shapes = computed(() =>
    Array.from({ length: this.count() }, (_, index) => index),
  );
}
