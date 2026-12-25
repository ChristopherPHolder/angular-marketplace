import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** What owners of the company need to know. */
@Service()
export class InvestorsStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'company-site/investors';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
