import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Goal } from '@marketplace/entities/goal/model';

import { GoalTitlePipe } from '../goal-title-pipe';

/** Everything about one goal beside a list, in groups that fold. */
@Component({
  selector: 'entity-goal-detail-panel',
  imports: [DatePipe, GoalTitlePipe, NumberPipe, TextPipe],
  templateUrl: './goal-detail-panel.html',
  styleUrl: './goal-detail-panel.scss',
})
export class GoalDetailPanel {
  readonly goal = input.required<Goal>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.goal().id);
    this.copied.set(true);
  }
}
