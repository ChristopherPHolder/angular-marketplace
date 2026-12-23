import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Goal } from '@marketplace/entities/goal/model';
import { GoalTitlePipe } from '@marketplace/entities/goal/ui';

/** Tells one of the goals from the others. */
@Component({
  selector: 'commissions-revenue-scenarios-page-item',
  imports: [GoalTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="chart" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'commissions/revenue-planning/revenue-scenario/' + goal().id
        "
        >{{ goal() | goalTitle }}</a
      >
      <small>
        <span>{{ goal().ownerName }}</span>
      </small>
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
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class RevenueScenariosPageItem {
  readonly goal = input.required<Goal>();
}
