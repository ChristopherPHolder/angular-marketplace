import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Policy, PolicyDraft } from '@marketplace/entities/policy/model';
import {
  PolicyLoader,
  PolicyRepository,
} from '@marketplace/entities/policy/data-access';
import { CategoryLoader } from '@marketplace/entities/category/data-access';

/** What may come back, and for how long. */
@Service()
export class PoliciesStore extends KindStore<Policy, PolicyDraft> {
  protected readonly domain = 'returns-center/policies';
  protected readonly loader = inject(PolicyLoader);
  protected readonly repository = inject(PolicyRepository);
  protected override readonly moves = ['retired'] as const;
  readonly categories = moreOf(CategoryLoader);
  readonly category = oneOf(CategoryLoader);
}
