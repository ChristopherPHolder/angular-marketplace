import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CLIENT_PACKAGE_OPTIONS,
  CLIENT_STATUSES,
  Client,
} from '@marketplace/entities/client/model';

/** How many clients there are of each kind and what they add up to. */
@Component({
  selector: 'entity-client-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './client-breakdown.html',
  styleUrl: './client-breakdown.scss',
})
export class ClientBreakdown {
  readonly clients = input.required<readonly Client[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'package'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? CLIENT_STATUSES : CLIENT_PACKAGE_OPTIONS;
    const all = this.clients();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce(
          (total, one) => total + (one.monthlyFee?.amount ?? 0),
          0,
        ),
      };
    });
  });
  protected readonly currency = computed(
    () =>
      this.clients().find((one) => one.monthlyFee)?.monthlyFee?.currency ??
      'EUR',
  );
}
