import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  BankTransactionLoader,
  BankTransactionRepository,
} from '@marketplace/entities/bank-transaction/data-access';
import {
  BankTransaction,
  BankTransactionDraft,
  BankTransactionStatus,
  nextBankTransactionStatuses,
} from '@marketplace/entities/bank-transaction/model';
import { InvoiceLoader } from '@marketplace/entities/invoice/data-access';
import { Invoice } from '@marketplace/entities/invoice/model';
import { LedgerStore } from '@marketplace/finance/ledger/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<BankTransactionStatus>[] = [
  { value: 'ignored', label: 'Ignore' },
  { value: 'new', label: 'Match again' },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Saying which payment belongs to which invoice. */
@Service()
export class BankMatchingStore {
  private readonly bankTransactionsLoader = inject(BankTransactionLoader);
  private readonly invoicesLoader = inject(InvoiceLoader);
  private readonly repository = inject(BankTransactionRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly ledger = inject(LedgerStore);
  private readonly version = signal(0);

  /** Bank movements, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<BankTransaction> | undefined> {
    const found = this.bankTransactionsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<BankTransaction | undefined> {
    return this.bankTransactionsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'new' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(
    bankTransaction: BankTransaction,
  ): readonly NextStep<BankTransactionStatus>[] {
    const next = nextBankTransactionStatuses(bankTransaction);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    bankTransaction: BankTransaction,
    status: BankTransactionStatus,
  ): Promise<BankTransaction> {
    const moved = await this.repository.change(bankTransaction.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: BankTransactionDraft): Promise<BankTransaction> {
    const bankTransaction = await this.repository.create(draft);
    this.refresh();
    return bankTransaction;
  }

  async change(
    id: string,
    changes: Partial<BankTransactionDraft>,
  ): Promise<BankTransaction> {
    const bankTransaction = await this.repository.change(id, changes);
    this.refresh();
    return bankTransaction;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.ledger.refresh();
  }

  invoices(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Invoice> | undefined> {
    return this.invoicesLoader.list(request);
  }

  invoice(id: () => string | undefined): ResourceRef<Invoice | undefined> {
    return this.invoicesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `match-a-payment`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `finance/bank-matching/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
