import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { LedgerEntry } from '@marketplace/entities/ledger-entry/model';

import { LedgerEntryTitlePipe } from '../ledger-entry-title-pipe';

/** What happened to one entry and what is still ahead, from its dates. */
@Component({
  selector: 'entity-ledger-entry-activity',
  imports: [DatePipe, LedgerEntryTitlePipe, NumberPipe, TextPipe],
  templateUrl: './ledger-entry-activity.html',
  styleUrl: './ledger-entry-activity.scss',
})
export class LedgerEntryActivity {
  readonly ledgerEntry = input.required<LedgerEntry>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Booked on', at: this.ledgerEntry().bookedOn }]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
