import { Component, computed, input } from '@angular/core';
import { Screen } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Holds the place of a free grid while its widgets load. */
@Component({
  selector: 'layout-free-grid-skeleton',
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
  styleUrl: './free-grid-skeleton.scss',
})
export class FreeGridSkeleton {
  readonly screen = input<Screen>('desktop');
  readonly count = input(5);

  protected readonly shapes = computed(() =>
    Array.from({ length: this.count() }, (_, index) => index),
  );
}
