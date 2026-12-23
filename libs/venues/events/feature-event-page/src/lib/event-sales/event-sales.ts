import { Component, computed, inject, input } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { Stat } from '@marketplace/design-system/stat';
import { Ticket } from '@marketplace/entities/ticket/model';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { HallPlan } from '@marketplace/toolkit/hall-plan';
import { ZoneSales } from '@marketplace/venues/events/ui';
import { salesPace, zoneNumbers } from '@marketplace/venues/events/util';

/** How an event sells: what came in, how quickly, and what is left at each price. */
@Component({
  selector: 'venues-event-sales',
  imports: [
    DatePipe,
    LineChart,
    MoneyPipe,
    NumberPipe,
    Skeleton,
    Stat,
    TextPipe,
    ZoneSales,
  ],
  template: `
    <h2>{{ 'How it sells' | text }}</h2>
    <div class="stats">
      <ds-stat [label]="'Sold' | text" [value]="soldText()" />
      @if (event().revenue; as revenue) {
        <ds-stat [label]="'Came in' | text" [value]="revenue | money" />
      }
      <ds-stat
        [label]="'In the last seven days' | text"
        [value]="pace().lastWeek | number"
      />
      @if (pace().fullOn; as day) {
        <ds-stat
          [label]="'Full, if it goes on like this' | text"
          [value]="day | date"
        />
      }
    </div>
    @if (pace().days.length > 1) {
      @defer (on viewport; prefetch on idle) {
        <core-line-chart
          [label]="'Tickets sold until each day' | text"
          [height]="200"
          [categories]="days()"
          [series]="series()"
        />
      } @placeholder {
        <ds-skeleton shape="block" height="200px" />
      }
    }
    @if (plan(); as plan) {
      <h3>{{ 'What is left' | text }}</h3>
      <venues-zone-sales [zones]="zones()" />
    }
  `,
  styleUrl: './event-sales.scss',
})
export class EventSales {
  readonly event = input.required<VenueEvent>();
  readonly plan = input<HallPlan>();
  readonly tickets = input<readonly Ticket[]>([]);

  private readonly texts = inject(Texts);
  protected readonly pace = computed(() =>
    salesPace(this.tickets(), this.event(), new Date()),
  );
  protected readonly days = computed(() =>
    this.pace().days.map(({ day }) => this.texts.day(day)),
  );
  protected readonly series = computed(() => [
    {
      name: this.texts.text('Sold'),
      values: this.pace().days.map(({ total }) => total),
    },
  ]);
  protected readonly zones = computed(() => {
    const plan = this.plan();
    return plan ? zoneNumbers(plan, this.event()) : [];
  });
  protected readonly soldText = computed(() =>
    this.texts.text('{count} of {total}', {
      count: this.texts.number(this.event().sold),
      total: this.texts.number(this.event().capacity),
    }),
  );
}
