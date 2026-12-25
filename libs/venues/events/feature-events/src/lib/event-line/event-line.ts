import { Component, computed, inject, input } from '@angular/core';
import { KindLabel } from '@marketplace/core/kinds/ui';
import {
  MoneyPipe,
  TextPipe,
  TimePipe,
} from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Progress } from '@marketplace/design-system/progress';
import {
  VENUE_EVENT_KIND,
  VenueEvent,
} from '@marketplace/entities/venue-event/model';

/** One evening: when, what, where, and how full it is. */
@Component({
  selector: 'venues-event-line',
  imports: [
    CardLink,
    Icon,
    KindLabel,
    MarketLink,
    MoneyPipe,
    Progress,
    TextPipe,
    TimePipe,
  ],
  template: `
    <time [attr.datetime]="event().startsAt">{{
      event().startsAt | time: 'with-day'
    }}</time>
    <div class="what">
      <a
        dsCardLink
        [coreMarketLink]="'venues/events/event-page/' + event().id"
        >{{ event().title }}</a
      >
      <span>{{ event().venueName }}</span>
      @if (clash()) {
        <span class="clash">
          <ds-icon name="warning" [size]="16" />
          {{ 'Something else is in the hall then' | text }}
        </span>
      }
    </div>
    <div class="sales">
      @if (event().capacity) {
        <ds-progress
          [value]="event().sold"
          [max]="event().capacity"
          [label]="'Sold' | text"
          [valueText]="soldText()"
        />
        <span
          >{{ soldText() }}
          @if (event().revenue; as revenue) {
            · {{ revenue | money }}
          }
        </span>
      } @else {
        <span>{{ 'No prices yet' | text }}</span>
      }
    </div>
    <core-kind-label [kind]="venueEventKind" [one]="event()" />
  `,
  styleUrl: './event-line.scss',
})
export class EventLine {
  protected readonly venueEventKind = VENUE_EVENT_KIND;
  readonly event = input.required<VenueEvent>();
  readonly clash = input(false);

  private readonly texts = inject(Texts);
  protected readonly soldText = computed(() =>
    this.texts.text('{count} of {total}', {
      count: this.texts.number(this.event().sold),
      total: this.texts.number(this.event().capacity),
    }),
  );
}
