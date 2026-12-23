import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  RECALL_STATUSES,
  Recall,
  RecallStatus,
} from '@marketplace/entities/recall/model';

const WAY: readonly RecallStatus[] = ['draft', 'open', 'done'];

/** What there is to know about this recall. */
@Component({
  selector: 'trust-safety-recall-match-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="recall().status"
      [statuses]="statuses"
      [way]="way"
    />
    <section>
      <h2>{{ 'What is wrong' | text }}</h2>
      <p>{{ recall().reason }}</p>
    </section>
    @if (recall().instructions; as instructions) {
      <section>
        <h2>{{ 'What to do' | text }}</h2>
        <p>{{ instructions }}</p>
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
export class RecallMatchPageStory {
  readonly recall = input.required<Recall>();

  protected readonly statuses = RECALL_STATUSES;
  protected readonly way = WAY;
}
