import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { ApiRequest } from '@marketplace/entities/api-request/model';
import { ApiRequestTitlePipe } from '@marketplace/entities/api-request/ui';

/** Tells one of the requests from the others. */
@Component({
  selector: 'integrations-consumers-page-item',
  imports: [ApiRequestTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="terminal" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'integrations/api-usage/consumer-usage/' + apiRequest().id
        "
        >{{ apiRequest() | apiRequestTitle }}</a
      >
      <small>
        <span>{{ apiRequest().keyName }}</span>
        <span>{{ apiRequest().ownerName }}</span>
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
export class ConsumersPageItem {
  readonly apiRequest = input.required<ApiRequest>();
}
