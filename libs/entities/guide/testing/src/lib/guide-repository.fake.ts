import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { GuideRepository } from '@marketplace/entities/guide/data-access';
import {
  Guide,
  GuideDraft,
  GUIDE_KIND,
} from '@marketplace/entities/guide/model';
import { guideMother } from './guide.mother';

/** Keeps guides in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class GuideRepositoryFake extends KindRepositoryFake<Guide, GuideDraft> {
  readonly kind = GUIDE_KIND;
  protected readonly mother = guideMother;
}

export function provideGuideRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    GuideRepositoryFake,
    { provide: GuideRepository, useExisting: GuideRepositoryFake },
  ]);
}
