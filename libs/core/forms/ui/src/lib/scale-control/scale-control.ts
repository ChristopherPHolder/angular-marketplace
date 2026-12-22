import {
  Component,
  computed,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { TextPipe } from '@marketplace/core/localization/ui';
import { UniqueIds } from '@marketplace/toolkit/ids';

/** More steps than this are too many to tell apart. */
const MOST = 11;

/** A number on a line, with words for its two ends. The arrow keys work as for any radio buttons. */
@Component({
  selector: 'core-scale-control',
  imports: [TextPipe],
  template: `
    <div class="steps">
      @for (step of steps(); track step) {
        <label [class.chosen]="value() === step">
          <input
            type="radio"
            [name]="group"
            [checked]="value() === step"
            (change)="value.set(step)"
            (blur)="touch.emit()"
          />
          {{ step }}
        </label>
      }
    </div>
    @if (ends(); as ends) {
      <p>
        <span>{{ ends[0] | text }}</span>
        <span>{{ ends[1] | text }}</span>
      </p>
    }
  `,
  styleUrl: './scale-control.scss',
})
export class ScaleControl implements FormValueControl<number | null> {
  /** Named differently from `min` and `max`, which signal forms would take over. */
  readonly from = input(0);
  readonly to = input(10);
  readonly ends = input<readonly [string, string]>();
  readonly value = model<number | null>(null);
  readonly touch = output<void>();

  protected readonly group = inject(UniqueIds).next('core-scale-control');
  protected readonly steps = computed(() => {
    const length = Math.min(MOST, Math.max(2, this.to() - this.from() + 1));
    return Array.from({ length }, (_, index) => this.from() + index);
  });
}
