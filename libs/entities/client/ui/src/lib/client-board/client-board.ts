import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CLIENT_PACKAGE_OPTIONS,
  CLIENT_STATUSES,
  Client,
} from '@marketplace/entities/client/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ClientTitlePipe } from '../client-title-pipe';

/** Clients in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-client-board',
  imports: [
    ClientTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './client-board.html',
  styleUrl: './client-board.scss',
})
export class ClientBoard {
  readonly clients = input.required<readonly Client[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    CLIENT_STATUSES.map((status) => {
      const all = this.clients().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce(
          (total, one) => total + (one.monthlyFee?.amount ?? 0),
          0,
        ),
      };
    }),
  );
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
}
