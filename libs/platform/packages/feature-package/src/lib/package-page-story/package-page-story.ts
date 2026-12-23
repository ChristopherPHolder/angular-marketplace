import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  CLIENT_STATUSES,
  Client,
  ClientStatus,
} from '@marketplace/entities/client/model';

const WAY: readonly ClientStatus[] = ['trial', 'active', 'ended'];

/** What there is to know about this client. */
@Component({
  selector: 'platform-package-page-story',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="client().status"
    [statuses]="statuses"
    [way]="way"
  /> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
  `,
})
export class PackagePageStory {
  readonly client = input.required<Client>();

  protected readonly statuses = CLIENT_STATUSES;
  protected readonly way = WAY;
}
