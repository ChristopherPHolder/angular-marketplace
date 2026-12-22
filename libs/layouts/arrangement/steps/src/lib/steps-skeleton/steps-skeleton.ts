import { Component, computed, input } from '@angular/core';
import { Screen } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Holds the place of steps while its widgets load. */
@Component({
  selector: 'layout-steps-skeleton',
  imports: [TextPipe],
  template: `
    <div role="group" aria-busy="true" [attr.aria-label]="'Loading' | text">
      <div
        class="shapes"
        [class.phone]="screen() === 'phone'"
        aria-hidden="true"
      >
        <div class="steps">
          @for (shape of shapes(); track shape) {
            <div class="shape"></div>
          }
        </div>
        <div class="shape step"></div>
      </div>
    </div>
  `,
  styleUrl: './steps-skeleton.scss',
})
export class StepsSkeleton {
  readonly screen = input<Screen>('desktop');
  readonly count = input(4);

  protected readonly shapes = computed(() =>
    Array.from({ length: this.count() }, (_, index) => index),
  );
}
