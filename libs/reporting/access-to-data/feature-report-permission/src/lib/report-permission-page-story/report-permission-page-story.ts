import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  ROLE_STATUSES,
  Role,
  RoleStatus,
} from '@marketplace/entities/role/model';

const WAY: readonly RoleStatus[] = ['draft', 'active', 'retired'];

/** What there is to know about this role. */
@Component({
  selector: 'reporting-report-permission-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="role().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (role().description; as description) {
      <section>
        <h2>{{ 'What it is for' | text }}</h2>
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
export class ReportPermissionPageStory {
  readonly role = input.required<Role>();

  protected readonly statuses = ROLE_STATUSES;
  protected readonly way = WAY;
}
