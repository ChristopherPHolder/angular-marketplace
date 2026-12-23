import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  PLAN_STATUSES,
  Plan,
  PlanStatus,
} from '@marketplace/entities/plan/model';

const WAY: readonly PlanStatus[] = ['draft', 'offered', 'retired'];

/** What there is to know about this plan. */
@Component({
  selector: 'facilities-maintenance-schedule-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="chosenPlan().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (chosenPlan().summary; as summary) {
      <section>
        <h2>{{ 'In short' | text }}</h2>
        <p>{{ summary }}</p>
      </section>
    } `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class MaintenanceSchedulePageStory {
  readonly chosenPlan = input.required<Plan>();

  protected readonly statuses = PLAN_STATUSES;
  protected readonly way = WAY;
}
