import { Component, computed, inject, input, output } from '@angular/core';
import { TextPipe, TimePipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { addMonths } from '@marketplace/toolkit/dates';
import { monthGrid } from '@marketplace/venues/events/util';

/** A month at a time. Where there is little room, only days with something on are left. */
@Component({
  selector: 'venues-events-month',
  imports: [Button, Icon, MarketLink, TextPipe, TimePipe],
  template: `
    <header>
      <button
        dsButton
        type="button"
        variant="ghost"
        [attr.aria-label]="'Previous month' | text"
        (click)="go(-1)"
      >
        <ds-icon name="chevron-left" />
      </button>
      <h2 aria-live="polite">{{ name() }}</h2>
      <button
        dsButton
        type="button"
        variant="ghost"
        [attr.aria-label]="'Next month' | text"
        (click)="go(1)"
      >
        <ds-icon name="chevron-right" />
      </button>
    </header>
    <table>
      <thead>
        <tr>
          @for (day of weekdays(); track day) {
            <th scope="col">{{ day }}</th>
          }
        </tr>
      </thead>
      <tbody>
        @for (week of weeks(); track $index) {
          <tr>
            @for (day of week; track day.day) {
              <td
                [class.outside]="day.isOutside"
                [class.today]="day.day === today()"
                [class.empty]="!day.entries.length"
              >
                <time [attr.datetime]="day.day">
                  <span class="short">{{ day.number }}</span>
                  <span class="long">{{ day.name }}</span>
                </time>
                @for (event of day.entries; track event.id) {
                  <a
                    [coreMarketLink]="'venues/events/event-page/' + event.id"
                    [class]="event.status"
                  >
                    {{ event.startsAt | time }}
                    <strong>{{ event.title }}</strong>
                    <small>{{ event.venueName }}</small>
                  </a>
                }
              </td>
            }
          </tr>
        }
      </tbody>
    </table>
    @if (!events().length) {
      <p>{{ 'Nothing planned in this month.' | text }}</p>
    }
  `,
  styleUrl: './events-month.scss',
})
export class EventsMonth {
  /** `2026-03` */
  readonly month = input.required<string>();
  readonly events = input.required<readonly VenueEvent[]>();
  /** `2026-03-09` */
  readonly today = input<string>();
  readonly monthChange = output<string>();

  private readonly texts = inject(Texts);
  protected readonly name = computed(() =>
    this.texts.day(`${this.month()}-01`, { month: 'long', year: 'numeric' }),
  );
  protected readonly weeks = computed(() =>
    monthGrid(this.month(), this.events()).map((week) =>
      week.map((day) => ({
        ...day,
        number: Number(day.day.slice(8)),
        name: this.texts.day(day.day, {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
        }),
      })),
    ),
  );
  protected readonly weekdays = computed(() =>
    this.weeks()[0].map(({ day }) => this.texts.day(day, { weekday: 'short' })),
  );

  protected go(months: number): void {
    this.monthChange.emit(addMonths(`${this.month()}-01`, months).slice(0, 7));
  }
}
