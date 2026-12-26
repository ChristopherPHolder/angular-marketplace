import { Service } from '@angular/core';
import { DomainStore } from '@marketplace/core/kinds/data-access';

/** What selling here costs. */
@Service()
export class FeesStore extends DomainStore {
  protected readonly domain = 'earnings/fees';
}
