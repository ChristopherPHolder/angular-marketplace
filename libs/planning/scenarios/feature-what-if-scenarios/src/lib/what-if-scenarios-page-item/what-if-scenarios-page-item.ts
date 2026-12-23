import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Experiment } from '@marketplace/entities/experiment/model';
import { ExperimentTitlePipe } from '@marketplace/entities/experiment/ui';

/** Tells one of the experiments from the others. */
@Component({
  selector: 'planning-what-if-scenarios-page-item',
  imports: [ExperimentTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="chart" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'planning/scenarios/what-if-scenario/' + experiment().id
        "
        >{{ experiment() | experimentTitle }}</a
      >
      <small>
        <span>{{ experiment().ownerName }}</span>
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
export class WhatIfScenariosPageItem {
  readonly experiment = input.required<Experiment>();
}
