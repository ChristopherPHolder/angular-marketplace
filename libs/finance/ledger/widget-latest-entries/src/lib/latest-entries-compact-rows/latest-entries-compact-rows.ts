import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { LedgerEntry } from '@marketplace/entities/ledger-entry/model';
import { LedgerEntryRow } from '@marketplace/entities/ledger-entry/ui';
import { LatestEntriesOptions } from '../latest-entries-options';

/** Many in little space. */
@Component({
  selector: 'finance-latest-entries-compact-rows',
  imports: [LedgerEntryRow, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of ledgerEntries(); track item.id) {
      <li>
        <entity-ledger-entry-row
          [ledgerEntry]="item"
          [link]="'finance/ledger/ledger-entry/' + item.id"
        />
      </li>
    }
  </ul>`,
  styles: `
    :host {
      display: block;
    }
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class LatestEntriesCompactRows {
  readonly options = input.required<LatestEntriesOptions>();
  readonly ledgerEntries = input.required<readonly LedgerEntry[]>();
}
