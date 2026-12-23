import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Plan } from '@marketplace/entities/plan/model';
import { PlanTitlePipe } from '@marketplace/entities/plan/ui';

/** Tells one of the plans from the others. */
@Component({
  selector: 'facilities-maintenance-schedules-page-item',
  imports: [Icon, MarketLink, PlanTitlePipe],
  template: `<span class="mark"><ds-icon name="tag" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'facilities/preventive/maintenance-schedule/' + chosenPlan().id
        "
        >{{ chosenPlan() | planTitle }}</a
      >
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class MaintenanceSchedulesPageItem {
  readonly chosenPlan = input.required<Plan>();
}
