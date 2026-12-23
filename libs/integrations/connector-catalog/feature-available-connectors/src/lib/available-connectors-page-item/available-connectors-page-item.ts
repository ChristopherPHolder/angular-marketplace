import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { App } from '@marketplace/entities/app/model';
import { AppTitlePipe } from '@marketplace/entities/app/ui';

/** Tells one of the apps from the others. */
@Component({
  selector: 'integrations-available-connectors-page-item',
  imports: [AppTitlePipe, Image, MarketLink],
  template: `<ds-image [src]="app().logo?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'integrations/connector-catalog/connector-profile/' + app().id
        "
        >{{ app() | appTitle }}</a
      >
      <small>
        <span>{{ app().developerName }}</span>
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
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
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
export class AvailableConnectorsPageItem {
  readonly app = input.required<App>();
}
