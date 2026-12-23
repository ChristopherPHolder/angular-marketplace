import { Component, computed, input, signal } from '@angular/core';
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ContractTitlePipe } from '../contract-title-pipe';

/** Contracts in the order of starts, month by month. */
@Component({
  selector: 'entity-contract-timeline',
  imports: [
    ContractTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './contract-timeline.html',
  styleUrl: './contract-timeline.scss',
})
export class ContractTimeline {
  readonly contracts = input.required<readonly Contract[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.contracts()
      .filter((one) => one.startsAt)
      .sort((a, b) => (a.startsAt ?? '').localeCompare(b.startsAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Contract[]>();
    for (const one of dated) {
      const month = (one.startsAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CONTRACT_KIND_OPTIONS = CONTRACT_KIND_OPTIONS;
}
