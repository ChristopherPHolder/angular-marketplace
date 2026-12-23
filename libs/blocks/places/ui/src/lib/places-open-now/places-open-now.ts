import {
  Component,
  afterNextRender,
  computed,
  input,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  Store,
  isStoreOpenAt,
  storeClosureAt,
} from '@marketplace/entities/store/model';
import { dayAt, isOpenAt, nextOpening } from '@marketplace/toolkit/dates';
import { onClock, onWeekday } from '../on-clock';
import { PlacesDayPipe } from '../places-day-pipe';

/**
 * Whether a store is open right now, until when, and otherwise when it opens
 * or why it is closed. By the clock of the store.
 */
@Component({
  selector: 'blocks-places-open-now',
  imports: [PlacesDayPipe, TextPipe],
  template: `@if (says(); as it) {
    @if (it.closes) {
      <span class="open">{{
        'Open until {time}'
          | text
            : { time: (onClock(it.closes) | placesDay: { timeStyle: 'short' }) }
      }}</span>
    } @else if (it.reason) {
      <span>{{ 'Closed today: {reason}' | text: { reason: it.reason } }}</span>
    } @else if (it.next) {
      <span>{{
        'Closed. Opens {day} at {time}'
          | text
            : {
                day:
                  (onWeekday(it.next.weekday) | placesDay: { weekday: 'long' }),
                time:
                  (onClock(it.next.opens) | placesDay: { timeStyle: 'short' }),
              }
      }}</span>
    } @else {
      <span>{{ 'Closed' | text }}</span>
    }
  }`,
  styles: `
    :host {
      display: block;
      min-block-size: 1.45em;
      font: 400 0.9375rem / 1.45 var(--font-body);
      color: var(--color-text-muted);
    }
    .open {
      color: var(--color-success);
      font-weight: 600;
    }
    span::before {
      content: '';
      display: inline-block;
      inline-size: 0.5em;
      block-size: 0.5em;
      margin-inline-end: 0.5em;
      border-radius: 50%;
      background: currentcolor;
      vertical-align: 0.1em;
    }
  `,
})
export class PlacesOpenNow {
  readonly store = input.required<Store>();

  /** Only in the browser: what the server wrote may be some minutes old. */
  private readonly now = signal<Date | undefined>(undefined);

  protected readonly onClock = onClock;
  protected readonly onWeekday = onWeekday;
  protected readonly says = computed(() => {
    const now = this.now();
    if (!now) return undefined;
    const store = this.store();
    const { hours, timeZone } = store;
    if (isStoreOpenAt(store, now)) {
      return {
        closes: hours.find((entry) => isOpenAt([entry], now, timeZone))?.closes,
      };
    }
    const reason = storeClosureAt(store, now)?.reason;
    const next = nextOpening(hours, now, timeZone);
    // On a holiday it doesn't open either, so nobody should come.
    const isWrong = next && this.isClosedOn(next.weekday, now);
    return { reason, next: isWrong ? undefined : next };
  });

  constructor() {
    afterNextRender(() => this.now.set(new Date()));
  }

  private isClosedOn(weekday: number, now: Date): boolean {
    const store = this.store();
    const day = Array.from(
      { length: 7 },
      (_, days) => new Date(now.getTime() + days * 86_400_000),
    ).find(
      (moment) =>
        (new Date(dayAt(moment, store.timeZone)).getUTCDay() || 7) === weekday,
    );
    return !!day && !!storeClosureAt(store, day);
  }
}
