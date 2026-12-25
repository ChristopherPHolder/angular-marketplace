import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Release } from '@marketplace/entities/release/model';
import { ReleaseRepository } from './release-repository';

/** Loads releases for a page, and follows what is asked for. */
@Service()
export class ReleaseLoader extends KindLoader<Release> {
  protected readonly repository = inject(ReleaseRepository);
}
