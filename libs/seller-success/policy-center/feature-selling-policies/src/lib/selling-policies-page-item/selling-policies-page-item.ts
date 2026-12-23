import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Policy } from '@marketplace/entities/policy/model';
import { PolicyTitlePipe } from '@marketplace/entities/policy/ui';

/** Tells one of the policies from the others. */
@Component({
  selector: 'seller-success-selling-policies-page-item',
  imports: [Icon, MarketLink, PolicyTitlePipe],
  template: `<span class="mark"><ds-icon name="file" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'seller-success/policy-center/selling-policy/' + policy().id
        "
        >{{ policy() | policyTitle }}</a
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
export class SellingPoliciesPageItem {
  readonly policy = input.required<Policy>();
}
