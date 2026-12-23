import { Pipe, PipeTransform } from '@angular/core';
import { Goal, goalTitle } from '@marketplace/entities/goal/model';

/** What it is called: `{{ goal | goalTitle }}`. Nothing while there is none. */
@Pipe({ name: 'goalTitle' })
export class GoalTitlePipe implements PipeTransform {
  transform(goal: Goal | null | undefined): string {
    return goal ? goalTitle(goal) : '';
  }
}
