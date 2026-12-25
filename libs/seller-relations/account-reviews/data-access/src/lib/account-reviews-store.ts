import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Report, ReportDraft } from '@marketplace/entities/report/model';
import {
  ReportLoader,
  ReportRepository,
} from '@marketplace/entities/report/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** Regular talks about how a seller is doing. */
@Service()
export class AccountReviewsStore extends KindStore<Report, ReportDraft> {
  protected readonly domain = 'seller-relations/account-reviews';
  protected readonly loader = inject(ReportLoader);
  protected readonly repository = inject(ReportRepository);
  protected override readonly moves = ['published', 'archived'] as const;
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
