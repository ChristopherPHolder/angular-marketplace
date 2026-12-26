import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Policy, PolicyDraft } from '@marketplace/entities/policy/model';
import {
  PolicyLoader,
  PolicyRepository,
} from '@marketplace/entities/policy/data-access';
import { CategoryLoader } from '@marketplace/entities/category/data-access';

/** What may not be sold where. */
@Service()
export class RestrictionsStore extends KindStore<Policy, PolicyDraft> {
  protected readonly domain = 'cross-border/restrictions';
  protected readonly loader = inject(PolicyLoader);
  protected readonly repository = inject(PolicyRepository);
  protected override readonly moves = ['retired'] as const;
  readonly categories = moreOf(CategoryLoader);
  readonly category = oneOf(CategoryLoader);
}
