import { Component, input } from '@angular/core';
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

import { ContractLabel } from '../contract-label/contract-label';
import { ContractTitlePipe } from '../contract-title-pipe';

/** One contract on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-contract-print-sheet',
  imports: [
    ContractLabel,
    ContractTitlePipe,
    DatePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './contract-print-sheet.html',
  styleUrl: './contract-print-sheet.scss',
})
export class ContractPrintSheet {
  readonly contract = input.required<Contract>();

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
