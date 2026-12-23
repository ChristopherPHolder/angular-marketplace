import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  COMPANY_STATUSES,
  Company,
  CompanyStatus,
} from '@marketplace/entities/company/model';

const WAY: readonly CompanyStatus[] = ['prospect', 'active', 'ended'];

/** What there is to know about this company. */
@Component({
  selector: 'identity-delegated-administrator-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="company().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (company().note; as note) {
      <section>
        <h2>{{ 'Note' | text }}</h2>
        <p>{{ note }}</p>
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
export class DelegatedAdministratorPageStory {
  readonly company = input.required<Company>();

  protected readonly statuses = COMPANY_STATUSES;
  protected readonly way = WAY;
}
