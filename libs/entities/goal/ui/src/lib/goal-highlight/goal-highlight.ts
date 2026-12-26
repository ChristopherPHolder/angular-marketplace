import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import { Goal, goalProgress } from '@marketplace/entities/goal/model';

/** What people look for in a goal. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-goal-highlight',
  imports: [NumberPipe, Progress, TextPipe],
  templateUrl: './goal-highlight.html',
})
export class GoalHighlight {
  readonly goal = input.required<Goal>();

  protected readonly progress = computed(() => goalProgress(this.goal()));
}
