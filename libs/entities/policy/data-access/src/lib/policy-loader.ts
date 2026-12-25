import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Policy } from '@marketplace/entities/policy/model';
import { PolicyRepository } from './policy-repository';

/** Loads policies for a page, and follows what is asked for. */
@Service()
export class PolicyLoader extends KindLoader<Policy> {
  protected readonly repository = inject(PolicyRepository);
}
