import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Subscription } from '@marketplace/entities/subscription/model';
import { SubscriptionTitlePipe } from '@marketplace/entities/subscription/ui';

/** Tells one of the subscriptions from the others. */
@Component({
  selector: 'recurring-cancellation-requests-page-item',
  imports: [Icon, MarketLink, SubscriptionTitlePipe],
  template: `<span class="mark"><ds-icon name="calendar" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'recurring/retention/cancellation-case/' + subscription().id
        "
        >{{ subscription() | subscriptionTitle }}</a
      >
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
    .title {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class CancellationRequestsPageItem {
  readonly subscription = input.required<Subscription>();
}
