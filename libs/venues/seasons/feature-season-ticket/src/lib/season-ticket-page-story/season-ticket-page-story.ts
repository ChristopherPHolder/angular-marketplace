import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  SEASON_STATUSES,
  Season,
  SeasonStatus,
} from '@marketplace/entities/season/model';

const WAY: readonly SeasonStatus[] = ['draft', 'on-sale', 'ended'];

/** What there is to know about this season ticket. */
@Component({
  selector: 'venues-season-ticket-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="season().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (season().description; as description) {
      <section>
        <h2>{{ 'What you get' | text }}</h2>
        <p>{{ description }}</p>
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
export class SeasonTicketPageStory {
  readonly season = input.required<Season>();

  protected readonly statuses = SEASON_STATUSES;
  protected readonly way = WAY;
}
