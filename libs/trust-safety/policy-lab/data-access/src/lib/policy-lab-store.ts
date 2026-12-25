import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Policy, PolicyDraft } from '@marketplace/entities/policy/model';
import {
  PolicyLoader,
  PolicyRepository,
} from '@marketplace/entities/policy/data-access';
import { ExperimentLoader } from '@marketplace/entities/experiment/data-access';

/** The community rules and how they change. */
@Service()
export class PolicyLabStore extends KindStore<Policy, PolicyDraft> {
  protected readonly domain = 'trust-safety/policy-lab';
  protected readonly loader = inject(PolicyLoader);
  protected readonly repository = inject(PolicyRepository);
  protected override readonly moves = [
    'review',
    'published',
    'retired',
  ] as const;
  readonly experiments = moreOf(ExperimentLoader);
  readonly experiment = oneOf(ExperimentLoader);
}
