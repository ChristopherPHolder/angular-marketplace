import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Quote, QuoteDraft } from '@marketplace/entities/quote/model';
import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import { ApprovalRuleLoader } from '@marketplace/entities/approval-rule/data-access';

/** Unusual deals that need a second look. */
@Service()
export class DealDeskStore extends KindStore<Quote, QuoteDraft> {
  protected readonly domain = 'quoting/deal-desk';
  protected readonly loader = inject(QuoteLoader);
  protected readonly repository = inject(QuoteRepository);
  protected override readonly moves = ['offered', 'declined'] as const;
  readonly approvalRules = moreOf(ApprovalRuleLoader);
  readonly approvalRule = oneOf(ApprovalRuleLoader);
}
