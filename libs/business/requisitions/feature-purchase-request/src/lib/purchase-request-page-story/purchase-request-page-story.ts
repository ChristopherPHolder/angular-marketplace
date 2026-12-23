import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  REQUISITION_STATUSES,
  Requisition,
  RequisitionStatus,
} from '@marketplace/entities/requisition/model';

const WAY: readonly RequisitionStatus[] = [
  'draft',
  'waiting',
  'approved',
  'ordered',
];

/** What there is to know about this requisition. */
@Component({
  selector: 'business-purchase-request-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="requisition().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (requisition().reason; as reason) {
      <section>
        <h2>{{ 'Why' | text }}</h2>
        <p>{{ reason }}</p>
      </section>
    }
    @if (requisition().answer; as answer) {
      <section>
        <h2>{{ 'Why not' | text }}</h2>
        <p>{{ answer }}</p>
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
export class PurchaseRequestPageStory {
  readonly requisition = input.required<Requisition>();

  protected readonly statuses = REQUISITION_STATUSES;
  protected readonly way = WAY;
}
