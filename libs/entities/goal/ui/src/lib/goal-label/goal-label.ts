import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  GOAL_STATUSES,
  Goal,
  goalOption,
} from '@marketplace/entities/goal/model';

/** Where it stands, in a word and a color: on track, at risk, reached, dropped. */
@Component({
  selector: 'entity-goal-label',
  imports: [Badge, TextPipe],
  templateUrl: './goal-label.html',
  styleUrl: './goal-label.scss',
})
export class GoalLabel {
  readonly goal = input.required<Goal>();

  protected readonly status = computed(() =>
    goalOption(GOAL_STATUSES, this.goal().status),
  );
}
