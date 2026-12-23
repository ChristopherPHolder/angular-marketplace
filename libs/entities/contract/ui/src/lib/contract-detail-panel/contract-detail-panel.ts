import { Component, input, signal } from '@angular/core';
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

/** Everything about one contract beside a list, in groups that fold. */
@Component({
  selector: 'entity-contract-detail-panel',
  imports: [ContractTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './contract-detail-panel.html',
  styleUrl: './contract-detail-panel.scss',
})
export class ContractDetailPanel {
  readonly contract = input.required<Contract>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CONTRACT_KIND_OPTIONS = CONTRACT_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.contract().id);
    this.copied.set(true);
  }
}
