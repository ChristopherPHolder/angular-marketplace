import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  STORE_STATUSES,
  Store,
  StoreStatus,
} from '@marketplace/entities/store/model';

const WAY: readonly StoreStatus[] = ['planned', 'open', 'on-a-break'];

/** What there is to know about this store. */
@Component({
  selector: 'fulfilment-fulfilment-location-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="shop().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (shop().note; as note) {
      <section>
        <h2>{{ 'Note' | text }}</h2>
        <p>{{ note }}</p>
      </section>
    } `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class FulfilmentLocationPageStory {
  readonly shop = input.required<Store>();

  protected readonly statuses = STORE_STATUSES;
  protected readonly way = WAY;
}
