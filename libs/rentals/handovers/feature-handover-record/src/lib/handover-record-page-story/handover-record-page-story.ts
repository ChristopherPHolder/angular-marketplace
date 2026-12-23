import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  RENTAL_STATUSES,
  Rental,
  RentalStatus,
} from '@marketplace/entities/rental/model';

const WAY: readonly RentalStatus[] = ['reserved', 'out', 'late'];

/** What there is to know about this rental. */
@Component({
  selector: 'rentals-handover-record-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="rental().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (rental().damage; as damage) {
      <section>
        <h2>{{ 'Damage' | text }}</h2>
        <p>{{ damage }}</p>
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
export class HandoverRecordPageStory {
  readonly rental = input.required<Rental>();

  protected readonly statuses = RENTAL_STATUSES;
  protected readonly way = WAY;
}
