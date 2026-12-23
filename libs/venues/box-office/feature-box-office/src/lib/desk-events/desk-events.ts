import { Component, computed, input } from '@angular/core';
import {
  NumberPipe,
  TextPipe,
  TimePipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Meter } from '@marketplace/design-system/meter';
import {
  VenueEvent,
  placesLeft,
} from '@marketplace/entities/venue-event/model';

/** What people can still buy at the desk, the next evening first. */
@Component({
  selector: 'venues-desk-events',
  imports: [Button, MarketLink, Meter, NumberPipe, TextPipe, TimePipe],
  template: `
    <ul>
      @for (row of rows(); track row.event.id) {
        <li>
          <div>
            <strong>{{ row.event.title }}</strong>
            <span
              >{{ row.event.startsAt | time: 'with-day' }} ·
              {{ row.event.venueName }}</span
            >
          </div>
          <div>
            <ds-meter
              [hideText]="true"
              [label]="row.event.title"
              [value]="row.event.sold"
              [max]="row.event.capacity || 1"
            />
            <span>{{
              row.left
                ? ('{count} left' | text: { count: (row.left | number) })
                : ('Nothing left' | text)
            }}</span>
          </div>
          @if (canSell() && row.left) {
            <a
              dsButton
              size="small"
              [coreMarketLink]="
                'venues/box-office/sell-at-the-door/' + row.event.id
              "
              [attr.aria-label]="
                'Sell: {name}' | text: { name: row.event.title }
              "
              >{{ 'Sell' | text }}</a
            >
          }
        </li>
      } @empty {
        <li>
          <span>{{ 'Nothing is on sale for the next days.' | text }}</span>
        </li>
      }
    </ul>
  `,
  styleUrl: './desk-events.scss',
})
export class DeskEvents {
  readonly events = input.required<readonly VenueEvent[]>();
  readonly canSell = input(false);

  protected readonly rows = computed(() =>
    this.events().map((event) => ({ event, left: placesLeft(event) })),
  );
}
