import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  CARRIER_STATUSES,
  Carrier,
  CarrierStatus,
} from '@marketplace/entities/carrier/model';

const WAY: readonly CarrierStatus[] = ['setup', 'active', 'ended'];

/** What there is to know about this carrier. */
@Component({
  selector: 'shipping-desk-carrier-profile-page-story',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="carrier().status"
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
export class CarrierProfilePageStory {
  readonly carrier = input.required<Carrier>();

  protected readonly statuses = CARRIER_STATUSES;
  protected readonly way = WAY;
}
