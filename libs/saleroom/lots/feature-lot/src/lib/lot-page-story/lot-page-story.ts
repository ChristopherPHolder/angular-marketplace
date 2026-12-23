import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import { LOT_STATUSES, Lot, LotStatus } from '@marketplace/entities/lot/model';

const WAY: readonly LotStatus[] = ['draft', 'open', 'sold', 'settled'];

/** What there is to know about this lot. */
@Component({
  selector: 'saleroom-lot-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="lot().status"
      [statuses]="statuses"
      [way]="way"
    />
    <section>
      <h2>{{ 'Description' | text }}</h2>
      <p>{{ lot().description }}</p>
    </section> `,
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
export class LotPageStory {
  readonly lot = input.required<Lot>();

  protected readonly statuses = LOT_STATUSES;
  protected readonly way = WAY;
}
