import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CLIENT_PACKAGE_OPTIONS,
  Client,
} from '@marketplace/entities/client/model';

import { ClientTitlePipe } from '../client-title-pipe';

/** All clients as one table for paper, with sums below. */
@Component({
  selector: 'entity-client-list-sheet',
  imports: [ClientTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './client-list-sheet.html',
  styleUrl: './client-list-sheet.scss',
})
export class ClientListSheet {
  readonly clients = input.required<readonly Client[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.clients();
    return {
      monthlyFee: all.reduce(
        (total, one) => total + (one.monthlyFee?.amount ?? 0),
        0,
      ),
      markets: all.reduce((total, one) => total + (one.markets ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () =>
      this.clients().find((one) => one.monthlyFee)?.monthlyFee?.currency ??
      'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CLIENT_PACKAGE_OPTIONS = CLIENT_PACKAGE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
