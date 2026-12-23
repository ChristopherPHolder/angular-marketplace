import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Subscription } from '@marketplace/entities/subscription/model';
import { SubscriptionTitlePipe } from '@marketplace/entities/subscription/ui';

/** Tells one of the subscriptions from the others. */
@Component({
  selector: 'recurring-subscription-boxes-page-item',
  imports: [Icon, SubscriptionTitlePipe],
  template: `<span class="mark"><ds-icon name="calendar" [size]="20" /></span>
    <div>
      <strong>{{ subscription() | subscriptionTitle }}</strong>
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
    strong {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class SubscriptionBoxesPageItem {
  readonly subscription = input.required<Subscription>();
}
