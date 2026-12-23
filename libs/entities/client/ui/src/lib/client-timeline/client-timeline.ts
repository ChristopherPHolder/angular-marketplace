import { Component, computed, input, signal } from '@angular/core';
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ClientTitlePipe } from '../client-title-pipe';

/** Clients in the order of renews, month by month. */
@Component({
  selector: 'entity-client-timeline',
  imports: [
    ClientTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './client-timeline.html',
  styleUrl: './client-timeline.scss',
})
export class ClientTimeline {
  readonly clients = input.required<readonly Client[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.clients()
      .filter((one) => one.renewsAt)
      .sort((a, b) => (a.renewsAt ?? '').localeCompare(b.renewsAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Client[]>();
    for (const one of dated) {
      const month = (one.renewsAt ?? '').slice(0, 7);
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
  protected readonly CLIENT_PACKAGE_OPTIONS = CLIENT_PACKAGE_OPTIONS;
}
