import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Quote, QuoteDraft } from '@marketplace/entities/quote/model';
import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import { JobsStore } from '@marketplace/repairs/jobs/data-access';
import { RepairLoader } from '@marketplace/entities/repair/data-access';

/** Saying the price before the work. */
@Service()
export class EstimatesStore extends KindStore<Quote, QuoteDraft> {
  protected readonly domain = 'repairs/estimates';
  protected readonly loader = inject(QuoteLoader);
  protected readonly repository = inject(QuoteRepository);
  protected override readonly moves = ['accepted', 'declined'] as const;
  protected override readonly leavesTracesIn = [inject(JobsStore)];
  readonly repairs = moreOf(RepairLoader);
  readonly repair = oneOf(RepairLoader);
}
