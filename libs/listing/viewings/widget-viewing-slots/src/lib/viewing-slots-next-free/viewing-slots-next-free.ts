import { Component, computed, input, output } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { ViewingSlotsDay, ViewingSlotsMoment } from '../viewing-slots-day';

/** Only the first free time, for who is in a hurry. */
@Component({
  selector: 'listing-viewing-slots-next-free',
  imports: [Button, DatePipe, Icon, TextPipe],
  template: `@if (next(); as one) {
    <p>
      <ds-icon name="clock" />
      <span
        >{{ 'Next free' | text }}
        <strong>{{ one.day | date }}, {{ one.time }}</strong></span
      >
      <button
        type="button"
        dsButton
        variant="secondary"
        (click)="picked.emit(one)"
      >
        {{ 'That suits me' | text }}
      </button>
    </p>
  }`,
  styles: `
    p {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    span {
      flex: 1 1 10rem;
    }
    strong {
      display: block;
      font: 600 1.25rem var(--font-heading);
    }
    ds-icon {
      color: var(--color-primary);
    }
  `,
})
export class ViewingSlotsNextFree {
  readonly days = input.required<readonly ViewingSlotsDay[]>();
  readonly picked = output<ViewingSlotsMoment>();

  protected readonly next = computed(() => {
    const free = this.days().find(({ times }) => times.length);
    return free && { day: free.day, time: free.times[0] };
  });
}
