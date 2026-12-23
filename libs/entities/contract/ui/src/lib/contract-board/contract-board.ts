import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CONTRACT_KIND_OPTIONS,
  CONTRACT_STATUSES,
  Contract,
} from '@marketplace/entities/contract/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ContractTitlePipe } from '../contract-title-pipe';

/** Contracts in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-contract-board',
  imports: [
    ContractTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './contract-board.html',
  styleUrl: './contract-board.scss',
})
export class ContractBoard {
  readonly contracts = input.required<readonly Contract[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    CONTRACT_STATUSES.map((status) => {
      const all = this.contracts().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.value?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () => this.contracts().find((one) => one.value)?.value?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CONTRACT_KIND_OPTIONS = CONTRACT_KIND_OPTIONS;
}
