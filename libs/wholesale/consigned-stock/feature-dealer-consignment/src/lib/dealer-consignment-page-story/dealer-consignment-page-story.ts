import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  CONSIGNMENT_STATUSES,
  Consignment,
  ConsignmentStatus,
} from '@marketplace/entities/consignment/model';

const WAY: readonly ConsignmentStatus[] = [
  'offered',
  'accepted',
  'listed',
  'sold',
];

/** What there is to know about this consignment. */
@Component({
  selector: 'wholesale-dealer-consignment-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="consignment().status"
      [statuses]="statuses"
      [way]="way"
    />
    <section>
      <h2>{{ 'Description' | text }}</h2>
      <p>{{ consignment().description }}</p>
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
export class DealerConsignmentPageStory {
  readonly consignment = input.required<Consignment>();

  protected readonly statuses = CONSIGNMENT_STATUSES;
  protected readonly way = WAY;
}
