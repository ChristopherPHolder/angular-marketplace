import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { BankTransactionLoader } from '@marketplace/entities/bank-transaction/data-access';
import { BankTransaction } from '@marketplace/entities/bank-transaction/model';
import { MetricLoader } from '@marketplace/entities/metric/data-access';
import { Metric } from '@marketplace/entities/metric/model';

/** Finds what the exchange risk of a page show. */
@Service()
export class ExchangeRiskStore {
  private readonly bankTransactionsLoader = inject(BankTransactionLoader);
  private readonly metricsLoader = inject(MetricLoader);

  bankTransactions(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<BankTransaction> | undefined> {
    return this.bankTransactionsLoader.list(request);
  }

  bankTransaction(
    id: () => string | undefined,
  ): ResourceRef<BankTransaction | undefined> {
    return this.bankTransactionsLoader.one(id);
  }

  metrics(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Metric> | undefined> {
    return this.metricsLoader.list(request);
  }

  metric(id: () => string | undefined): ResourceRef<Metric | undefined> {
    return this.metricsLoader.one(id);
  }
}
