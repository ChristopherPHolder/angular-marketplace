import { Component, computed, input } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';

/** How much there is, how much it takes, and what is left until then. */
@Component({
  selector: 'core-goal',
  imports: [AmountPipe, Progress, TextPipe],
  templateUrl: './goal.html',
  styleUrl: './goal.scss',
})
export class Goal {
  /** What it is about, for people who can't see the bar. */
  readonly label = input.required<string>();
  readonly value = input.required<number>();
  readonly target = input.required<number>();
  /** `money`, `%` or a word such as `photos`. */
  readonly unit = input('');
  /** What the value is, such as `raised`. */
  readonly reached = input('done');
  /** What the rest is. */
  readonly open = input('to go');
  /** Says it when nothing is left. */
  readonly complete = input('That’s all of it');

  protected readonly rest = computed(() =>
    Math.max(0, this.target() - this.value()),
  );
}
