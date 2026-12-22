import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { NextStep, NextSteps } from '@marketplace/core/processes/ui';
import { NotificationStatus } from '@marketplace/entities/notification/model';

const STEPS: readonly NextStep<NotificationStatus>[] = [
  { value: 'read', label: 'Mark as read' },
  { value: 'archived', label: 'Archive' },
];

/** The buttons for what can be done next with notifications. */
@Component({
  selector: 'search-saved-searches-next-steps',
  imports: [NextSteps],
  template: `<core-next-steps
    [steps]="steps()"
    [busy]="busy()"
    (chosen)="chosen.emit($event)"
  />`,
})
export class SavedSearchesNextSteps {
  /** What the store says is possible now. */
  readonly statuses = input.required<readonly NotificationStatus[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly chosen = output<NotificationStatus>();

  protected readonly steps = computed(() =>
    STEPS.filter(({ value }) => this.statuses().includes(value)),
  );
}
