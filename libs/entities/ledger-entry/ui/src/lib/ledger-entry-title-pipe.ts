import { Pipe, PipeTransform } from '@angular/core';
import {
  LedgerEntry,
  ledgerEntryTitle,
} from '@marketplace/entities/ledger-entry/model';

/** What it is called: `{{ ledgerEntry | ledgerEntryTitle }}`. Nothing while there is none. */
@Pipe({ name: 'ledgerEntryTitle' })
export class LedgerEntryTitlePipe implements PipeTransform {
  transform(ledgerEntry: LedgerEntry | null | undefined): string {
    return ledgerEntry ? ledgerEntryTitle(ledgerEntry) : '';
  }
}
