import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  CONTRACT_STATUSES,
  Contract,
  nextContractStatuses,
} from '@marketplace/entities/contract/model';

/** Every status one contract can have, where it is now and what may come next. */
@Component({
  selector: 'entity-contract-flow',
  imports: [TextPipe],
  templateUrl: './contract-flow.html',
  styleUrl: './contract-flow.scss',
})
export class ContractFlow {
  readonly contract = input.required<Contract>();

  protected readonly looking = linkedSignal(() => this.contract().status);
  protected readonly steps = computed(() => {
    const next = nextContractStatuses(this.contract());
    return CONTRACT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.contract().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextContractStatuses({
      ...this.contract(),
      status: this.looking(),
    });
    return CONTRACT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
