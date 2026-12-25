import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Policy, PolicyDraft } from '@marketplace/entities/policy/model';
import {
  PolicyLoader,
  PolicyRepository,
} from '@marketplace/entities/policy/data-access';
import { CaseLoader } from '@marketplace/entities/case/data-access';

/** How quickly customers hear from us. */
@Service()
export class SlaStore extends KindStore<Policy, PolicyDraft> {
  protected readonly domain = 'helpdesk/sla';
  protected readonly loader = inject(PolicyLoader);
  protected readonly repository = inject(PolicyRepository);
  protected override readonly moves = ['published', 'retired'] as const;
  readonly cases = moreOf(CaseLoader);
  readonly supportCase = oneOf(CaseLoader);
}
