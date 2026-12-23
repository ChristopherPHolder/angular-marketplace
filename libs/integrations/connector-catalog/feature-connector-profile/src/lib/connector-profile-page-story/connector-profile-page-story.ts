import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import { APP_STATUSES, App, AppStatus } from '@marketplace/entities/app/model';

const WAY: readonly AppStatus[] = ['draft', 'review', 'live'];

/** What there is to know about this app. */
@Component({
  selector: 'integrations-connector-profile-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="app().status"
      [statuses]="statuses"
      [way]="way"
    />
    <section>
      <h2>{{ 'What it does' | text }}</h2>
      <p>{{ app().description }}</p>
    </section>
    @if (app().reviewNote; as reviewNote) {
      <section>
        <h2>{{ 'What the reviewer says' | text }}</h2>
        <p>{{ reviewNote }}</p>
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
export class ConnectorProfilePageStory {
  readonly app = input.required<App>();

  protected readonly statuses = APP_STATUSES;
  protected readonly way = WAY;
}
