import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Metric } from '@marketplace/entities/metric/model';
import { MetricTitlePipe } from '@marketplace/entities/metric/ui';

/** Tells one of the numbers from the others, and what it says. */
@Component({
  selector: 'sustainability-emission-records-page-item',
  imports: [Icon, MarketLink, MetricTitlePipe],
  template: `<span class="mark"><ds-icon name="chart" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'sustainability/emissions/emission-record/' + metric().id
        "
        >{{ metric() | metricTitle }}</a
      >
      <p>{{ metric().explanation }}</p>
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
    p {
      display: -webkit-box;
      max-inline-size: 60ch;
      margin: var(--space) 0 0;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
    }
  `,
})
export class EmissionRecordsPageItem {
  readonly metric = input.required<Metric>();
}
