import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import { Goal, goalProgress } from '@marketplace/entities/goal/model';

/** What people look for in a goal. Every larger view has it in it. */
@Component({
  selector: 'entity-goal-highlight',
  imports: [NumberPipe, Progress, TextPipe],
  templateUrl: './goal-highlight.html',
  styleUrl: './goal-highlight.scss',
})
export class GoalHighlight {
  readonly goal = input.required<Goal>();

  protected readonly progress = computed(() => goalProgress(this.goal()));
}
