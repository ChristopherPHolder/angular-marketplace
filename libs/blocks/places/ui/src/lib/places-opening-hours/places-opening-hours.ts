import {
  Component,
  afterNextRender,
  computed,
  input,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Store } from '@marketplace/entities/store/model';
import { dayAt } from '@marketplace/toolkit/dates';
import { onClock, onWeekday } from '../on-clock';
import { PlacesDayPipe } from '../places-day-pipe';

const saysTheSame = (one: Store['hours'], other: Store['hours']) =>
  one.length === other.length &&
  one.every(
    ({ opens, closes }, index) =>
      opens === other[index].opens && closes === other[index].closes,
  );

/**
 * When a store is open. Days with the same hours share a line, and closed days
 * that are still to come are below.
 */
@Component({
  selector: 'blocks-places-opening-hours',
  imports: [PlacesDayPipe, TextPipe],
  templateUrl: './places-opening-hours.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
      color: var(--color-text);
      font: 400 0.9375rem / 1.5 var(--font-body);
      font-variant-numeric: tabular-nums;
    }
    dl,
    dd,
    ul {
      margin: 0;
      padding: 0;
    }
    dl {
      display: grid;
      gap: calc(var(--space) * 1.5);
    }
    dl div {
      display: grid;
      grid-template-columns: 6.5rem auto;
    }
    dd {
      grid-column: 2;
    }
    .closed,
    ul {
      color: var(--color-text-muted);
    }
    ul {
      list-style: none;
    }
    b {
      font-weight: 600;
    }
  `,
})
export class PlacesOpeningHours {
  readonly store = input.required<Store>();

  protected readonly onClock = onClock;
  protected readonly onWeekday = onWeekday;
  protected readonly week = computed(() => {
    const { hours } = this.store();
    const stretches: { from: number; to: number; hours: Store['hours'] }[] = [];
    for (const weekday of [1, 2, 3, 4, 5, 6, 7]) {
      const own = hours
        .filter((entry) => entry.weekday === weekday)
        .sort((one, other) => one.opens.localeCompare(other.opens));
      const last = stretches.at(-1);
      if (last && saysTheSame(last.hours, own)) last.to = weekday;
      else stretches.push({ from: weekday, to: weekday, hours: own });
    }
    return stretches;
  });

  /** Only in the browser: the server may still know a day that is over. */
  private readonly today = signal('');
  protected readonly closures = computed(() =>
    this.store()
      .closures.filter(({ from, until = from }) => until >= this.today())
      .slice(0, 3),
  );

  constructor() {
    afterNextRender(() =>
      this.today.set(dayAt(new Date(), this.store().timeZone)),
    );
  }
}
