import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  CONTRACT_STATUSES,
  Contract,
  ContractStatus,
} from '@marketplace/entities/contract/model';

const WAY: readonly ContractStatus[] = ['draft', 'review', 'signed', 'ended'];

/** What there is to know about this contract. */
@Component({
  selector: 'contract-pricing-discount-agreement-page-story',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="contract().status"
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
export class DiscountAgreementPageStory {
  readonly contract = input.required<Contract>();

  protected readonly statuses = CONTRACT_STATUSES;
  protected readonly way = WAY;
}
