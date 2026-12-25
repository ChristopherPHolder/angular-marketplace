import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { LedgerStore } from '@marketplace/finance/ledger/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** What goes to the tax office. */
@Service()
export class TaxReturnsStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'finance/tax-returns';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['final', 'archived'] as const;
  protected override readonly leavesTracesIn = [inject(LedgerStore)];
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
