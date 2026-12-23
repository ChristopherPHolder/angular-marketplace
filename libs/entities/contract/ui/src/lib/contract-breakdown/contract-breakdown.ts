import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CONTRACT_KIND_OPTIONS,
  CONTRACT_STATUSES,
  Contract,
} from '@marketplace/entities/contract/model';

/** How many contracts there are of each kind and what they add up to. */
@Component({
  selector: 'entity-contract-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './contract-breakdown.html',
  styleUrl: './contract-breakdown.scss',
})
export class ContractBreakdown {
  readonly contracts = input.required<readonly Contract[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? CONTRACT_STATUSES : CONTRACT_KIND_OPTIONS;
    const all = this.contracts();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.value?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.contracts().find((one) => one.value)?.value?.currency ?? 'EUR',
  );
}
