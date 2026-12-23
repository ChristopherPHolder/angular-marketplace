import { Pipe, PipeTransform } from '@angular/core';
import {
  BankTransaction,
  bankTransactionTitle,
} from '@marketplace/entities/bank-transaction/model';

/** What it is called: `{{ bankTransaction | bankTransactionTitle }}`. Nothing while there is none. */
@Pipe({ name: 'bankTransactionTitle' })
export class BankTransactionTitlePipe implements PipeTransform {
  transform(bankTransaction: BankTransaction | null | undefined): string {
    return bankTransaction ? bankTransactionTitle(bankTransaction) : '';
  }
}
