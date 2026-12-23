import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CONTRACT_KIND_OPTIONS,
  Contract,
} from '@marketplace/entities/contract/model';

import { ContractTitlePipe } from '../contract-title-pipe';

/** All contracts as one table for paper, with sums below. */
@Component({
  selector: 'entity-contract-list-sheet',
  imports: [ContractTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './contract-list-sheet.html',
  styleUrl: './contract-list-sheet.scss',
})
export class ContractListSheet {
  readonly contracts = input.required<readonly Contract[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.contracts();
    return {
      value: all.reduce((total, one) => total + (one.value?.amount ?? 0), 0),
      noticeDays: all.reduce((total, one) => total + (one.noticeDays ?? 0), 0),
    };
  });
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

  protected print(): void {
    globalThis.print?.();
  }
}
