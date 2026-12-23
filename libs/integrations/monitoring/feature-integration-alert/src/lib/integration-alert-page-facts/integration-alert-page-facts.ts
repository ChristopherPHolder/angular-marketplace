import { Component, input } from '@angular/core';
import { ChoicePipe, TextPipe } from '@marketplace/core/localization/ui';
import {
  INCIDENT_AREA_OPTIONS,
  INCIDENT_SEVERITY_OPTIONS,
  Incident,
} from '@marketplace/entities/incident/model';

/** Everything on record about it. */
@Component({
  selector: 'integrations-integration-alert-page-facts',
  imports: [ChoicePipe, TextPipe],
  templateUrl: './integration-alert-page-facts.html',
  styles: `
    :host {
      display: block;
    }
    :host(:not(:first-child)) {
      margin-block-start: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      column-gap: calc(var(--space) * 8);
      margin: 0;
    }
    div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      min-inline-size: 0;
      margin: 0;
      overflow-wrap: anywhere;
      text-align: end;
    }
  `,
})
export class IntegrationAlertPageFacts {
  readonly incident = input.required<Incident>();
  protected readonly severityOptions = INCIDENT_SEVERITY_OPTIONS;
  protected readonly areaOptions = INCIDENT_AREA_OPTIONS;
}
