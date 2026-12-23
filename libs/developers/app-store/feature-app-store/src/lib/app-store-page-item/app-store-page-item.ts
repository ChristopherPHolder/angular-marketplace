import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { App } from '@marketplace/entities/app/model';
import { AppTitlePipe } from '@marketplace/entities/app/ui';

/** Tells one of the apps from the others. */
@Component({
  selector: 'developers-app-store-page-item',
  imports: [AppTitlePipe, Image, MarketLink],
  template: `<ds-image [src]="app().logo?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="'developers/app-store/app-page/' + app().id"
        >{{ app() | appTitle }}</a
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
  `,
})
export class AppStorePageItem {
  readonly app = input.required<App>();
}
