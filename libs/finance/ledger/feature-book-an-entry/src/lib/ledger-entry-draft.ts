import { Answers, FormValues } from '@marketplace/core/forms/util';
import { LedgerEntryDraft } from '@marketplace/entities/ledger-entry/model';

/** What the page knows without asking. */
export interface LedgerEntryStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function ledgerEntryDraftFrom(
  values: FormValues,
  from: LedgerEntryStart,
): LedgerEntryDraft {
  const answers = new Answers(values);
  return {
    text: answers.text('text'),
    amount: answers.money('amount', from.currency),
    side: answers.choice('side', 'debit'),
    taxRate: answers.has('taxRate') ? answers.number('taxRate') : undefined,
    receipt: answers.has('receipt') ? answers.text('receipt') : undefined,
    bookedOn: answers.day('bookedOn'),
    accountId: '',
  };
}
