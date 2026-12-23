import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  TRAINING_STATUSES,
  Training,
  TrainingStatus,
} from '@marketplace/entities/training/model';

const WAY: readonly TrainingStatus[] = ['open', 'booked', 'passed'];

/** What there is to know about this training. */
@Component({
  selector: 'staff-course-page-story',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="training().status"
    [statuses]="statuses"
    [way]="way"
  /> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
  `,
})
export class CoursePageStory {
  readonly training = input.required<Training>();

  protected readonly statuses = TRAINING_STATUSES;
  protected readonly way = WAY;
}
