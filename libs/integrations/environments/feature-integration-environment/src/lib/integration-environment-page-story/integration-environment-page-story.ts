import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  RELEASE_STATUSES,
  Release,
  ReleaseStatus,
} from '@marketplace/entities/release/model';

const WAY: readonly ReleaseStatus[] = [
  'planned',
  'rolling',
  'live',
  'rolled-back',
];

/** What there is to know about this release. */
@Component({
  selector: 'integrations-integration-environment-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="release().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (release().notes; as notes) {
      <section>
        <h2>{{ 'What changes' | text }}</h2>
        <p>{{ notes }}</p>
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
export class IntegrationEnvironmentPageStory {
  readonly release = input.required<Release>();

  protected readonly statuses = RELEASE_STATUSES;
  protected readonly way = WAY;
}
