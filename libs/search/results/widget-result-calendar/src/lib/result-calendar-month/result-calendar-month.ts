import { Component, computed, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Calendar } from '@marketplace/design-system/calendar';
import { ListingRow } from '@marketplace/entities/listing/ui';
import { Day } from '@marketplace/toolkit/dates';
import { ResultDay } from '../result-calendar-widget/result-calendar-widget';

/** A calendar with the number of listings on each day. */
@Component({
  selector: 'search-result-calendar-month',
  imports: [Calendar, DatePipe, ListingRow, TextPipe],
  template: `<div class="month">
    <ds-calendar
      [language]="language()"
      [value]="chosen()"
      (valueChange)="day.set($event)"
      [note]="note()"
      [unavailable]="isEmpty()"
      [previousLabel]="'Previous month' | text"
      [nextLabel]="'Next month' | text"
    />
    <section>
      <h3>{{ chosen() | date: 'long' }}</h3>
      <ul>
        @for (listing of there(); track listing.id) {
          <li>
            <entity-listing-row
              [listing]="listing"
              [link]="'listing/details/' + listing.id"
            />
          </li>
        }
      </ul>
    </section>
  </div>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .month {
      display: grid;
      gap: calc(var(--space) * 6);
      align-items: start;
    }
    h3 {
      margin: 0 0 calc(var(--space) * 3);
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    li + li {
      margin-block-start: calc(var(--space) * 3);
    }
    @container (width >= 48rem) {
      .month {
        grid-template-columns: 22rem minmax(0, 1fr);
      }
    }
  `,
})
export class ResultCalendarMonth {
  readonly days = input.required<readonly ResultDay[]>();
  readonly language = input.required<string>();

  /** The first day with something, until somebody chooses another. */
  protected readonly day = signal<Day | undefined>(undefined);
  protected readonly chosen = computed(
    () => this.day() ?? this.days()[0]?.day ?? '',
  );
  private readonly counts = computed(
    () =>
      new Map(this.days().map(({ day, listings }) => [day, listings.length])),
  );
  protected readonly note = computed(() => {
    const counts = this.counts();
    return (day: Day) => (counts.has(day) ? String(counts.get(day)) : '');
  });
  protected readonly isEmpty = computed(() => {
    const counts = this.counts();
    return (day: Day) => !counts.has(day);
  });
  protected readonly there = computed(
    () => this.days().find(({ day }) => day === this.chosen())?.listings ?? [],
  );
}
