import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { ApiKey } from '@marketplace/entities/api-key/model';
import { ApiKeyTitlePipe } from '@marketplace/entities/api-key/ui';

/** Tells one of the aPI keys from the others. */
@Component({
  selector: 'identity-service-accounts-page-item',
  imports: [ApiKeyTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="key" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'identity/service-accounts/service-account/' + apiKey().id
        "
        >{{ apiKey() | apiKeyTitle }}</a
      >
      <small>
        <span>{{ apiKey().ownerName }}</span>
        @if (apiKey().appId) {
          <span>{{ apiKey().appName }}</span>
        }
      </small>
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
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class ServiceAccountsPageItem {
  readonly apiKey = input.required<ApiKey>();
}
