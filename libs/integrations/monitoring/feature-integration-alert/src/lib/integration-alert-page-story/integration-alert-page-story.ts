import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  INCIDENT_STATUSES,
  Incident,
  IncidentStatus,
} from '@marketplace/entities/incident/model';

const WAY: readonly IncidentStatus[] = ['open', 'working', 'resolved'];

/** What there is to know about this incident. */
@Component({
  selector: 'integrations-integration-alert-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="incident().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (incident().summary; as summary) {
      <section>
        <h2>{{ 'What we know' | text }}</h2>
        <p>{{ summary }}</p>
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
export class IntegrationAlertPageStory {
  readonly incident = input.required<Incident>();

  protected readonly statuses = INCIDENT_STATUSES;
  protected readonly way = WAY;
}
