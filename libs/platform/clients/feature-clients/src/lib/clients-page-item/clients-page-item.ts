import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Client } from '@marketplace/entities/client/model';
import { ClientTitlePipe } from '@marketplace/entities/client/ui';

/** Tells one of the clients from the others. */
@Component({
  selector: 'platform-clients-page-item',
  imports: [ClientTitlePipe, Image, MarketLink],
  template: `<ds-image [src]="client().logo?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="'platform/clients/client/' + client().id"
        >{{ client() | clientTitle }}</a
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
export class ClientsPageItem {
  readonly client = input.required<Client>();
}
