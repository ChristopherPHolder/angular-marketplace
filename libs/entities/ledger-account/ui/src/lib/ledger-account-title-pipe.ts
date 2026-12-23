import { Pipe, PipeTransform } from '@angular/core';
import {
  LedgerAccount,
  ledgerAccountTitle,
} from '@marketplace/entities/ledger-account/model';

/** What it is called: `{{ ledgerAccount | ledgerAccountTitle }}`. Nothing while there is none. */
@Pipe({ name: 'ledgerAccountTitle' })
export class LedgerAccountTitlePipe implements PipeTransform {
  transform(ledgerAccount: LedgerAccount | null | undefined): string {
    return ledgerAccount ? ledgerAccountTitle(ledgerAccount) : '';
  }
}
