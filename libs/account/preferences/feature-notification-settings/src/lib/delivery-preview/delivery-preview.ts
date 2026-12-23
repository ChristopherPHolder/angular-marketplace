import { Component, computed, inject, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  DELIVERY_CHANNELS,
  Delivery,
  DeliveryPreferences,
  deliveriesOf,
} from '@marketplace/core/notifications/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';

const EXAMPLES = [
  { value: 'order.shipped', label: 'Your order is on its way' },
  { value: 'auction.outbid', label: 'Somebody bids more than you' },
  { value: 'message.received', label: 'Somebody writes to you' },
  { value: 'search.new-match', label: 'There is a new find for your search' },
  { value: 'review.posted', label: 'Somebody rates your shop' },
  { value: 'market.announcement', label: 'We have news' },
  { value: 'session.new-device', label: 'Somebody signs in on a new device' },
] as const;

const REASONS: Readonly<Record<NonNullable<Delivery['waitsFor']>, string>> = {
  quiet: 'when your quiet hours are over',
  pause: 'when your break is over',
  digest: 'together with everything else',
};

/** Tries out what somebody chose: this happens at that time, so what comes when? */
@Component({
  selector: 'account-delivery-preview',
  imports: [FormField, Input, Select, TextPipe],
  template: `
    <div class="question">
      <ds-form-field [label]="'When this happens' | text">
        <select dsSelect [options]="examples()" [(value)]="topic"></select>
      </ds-form-field>
      <ds-form-field [label]="'At' | text">
        <input
          dsInput
          type="time"
          [required]="true"
          [value]="time()"
          (input)="time.set($any($event.target).value || time())"
        />
      </ds-form-field>
    </div>
    <ul aria-live="polite">
      <li>
        <span>{{ 'Inbox' | text }}</span>
        <strong>{{ 'right away' | text }}</strong>
      </li>
      @for (one of deliveries(); track one.channel) {
        <li>
          <span>{{ one.label | text }}</span>
          <span>
            <strong>{{ one.when }}</strong>
            @if (one.reason) {
              <small>{{ one.reason | text }}</small>
            }
          </span>
        </li>
      }
    </ul>
  `,
  styles: `
    .question {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
      gap: calc(var(--space) * 4);
    }
    ul {
      margin: calc(var(--space) * 4) 0 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: minmax(6rem, 1fr) 2fr;
      gap: calc(var(--space) * 4);
      padding-block: calc(var(--space) * 3);
      border-block-end: 1px solid var(--color-border);
    }
    small {
      display: block;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class DeliveryPreview {
  private readonly texts = inject(Texts);

  readonly preferences = input.required<DeliveryPreferences>();

  protected readonly topic = signal<string>(EXAMPLES[0].value);
  protected readonly time = signal('23:00');
  protected readonly examples = computed(() =>
    EXAMPLES.map(({ value, label }) => ({
      value,
      label: this.texts.text(label),
    })),
  );
  protected readonly deliveries = computed(() => {
    const [hours, minutes] = this.time().split(':').map(Number);
    const now = new Date();
    now.setHours(hours, minutes, 0, 0);
    return deliveriesOf(this.topic(), this.preferences(), now).map(
      ({ channel, at, waitsFor }) => ({
        channel,
        label:
          DELIVERY_CHANNELS.find(({ value }) => value === channel)?.label ??
          channel,
        when:
          at.getTime() === now.getTime()
            ? this.texts.text('right away')
            : new Intl.DateTimeFormat(this.texts.language(), {
                weekday: 'long',
                hour: 'numeric',
                minute: '2-digit',
              }).format(at),
        reason: waitsFor && REASONS[waitsFor],
      }),
    );
  });
}
