import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Case, CaseDraft } from '@marketplace/entities/case/model';
import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** What customers say is wrong with products. */
@Service()
export class ComplaintAnalysisStore extends KindStore<Case, CaseDraft> {
  protected readonly domain = 'quality/complaint-analysis';
  protected readonly loader = inject(CaseLoader);
  protected readonly repository = inject(CaseRepository);
  protected override readonly moves = ['open', 'solved', 'closed'] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
