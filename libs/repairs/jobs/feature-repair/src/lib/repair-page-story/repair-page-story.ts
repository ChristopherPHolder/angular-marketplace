import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  REPAIR_STATUSES,
  Repair,
  RepairStatus,
} from '@marketplace/entities/repair/model';

const WAY: readonly RepairStatus[] = [
  'received',
  'diagnosed',
  'working',
  'ready',
];

/** What there is to know about this repair. */
@Component({
  selector: 'repairs-repair-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="repair().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (repair().diagnosis; as diagnosis) {
      <section>
        <h2>{{ 'What we found' | text }}</h2>
        <p>{{ diagnosis }}</p>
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
export class RepairPageStory {
  readonly repair = input.required<Repair>();

  protected readonly statuses = REPAIR_STATUSES;
  protected readonly way = WAY;
}
