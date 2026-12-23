import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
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
import { MarketLoader } from '@marketplace/entities/market/data-access';
import { Market } from '@marketplace/entities/market/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<BankTransactionStatus>[] = [
  { value: 'matched', label: 'Mark as matched' },
  { value: 'ignored', label: 'Ignore' },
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

/** Changing one currency into another. */
@Service()
export class CurrencyConversionStore {
  private readonly bankTransactionsLoader = inject(BankTransactionLoader);
  private readonly marketsLoader = inject(MarketLoader);
  private readonly repository = inject(BankTransactionRepository);
  private readonly api = inject(ApiClient);
  private readonly marketStore = inject(MarketStore);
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  markets(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Market> | undefined> {
    return this.marketsLoader.list(request);
  }

  tradingMarket(id: () => string | undefined): ResourceRef<Market | undefined> {
    return this.marketsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `convert-currency`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.marketStore.configuration().market}/requests`,
      {
        kind: `treasury/currency-conversion/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
  }

  private settingsPath(page: string): string {
    const { market } = this.marketStore.configuration();
    return `markets/${market}/settings/treasury/currency-conversion/${page}`;
  }
}
