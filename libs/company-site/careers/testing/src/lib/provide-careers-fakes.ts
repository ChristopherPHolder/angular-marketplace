import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideJobApplicationRepositoryFake } from '@marketplace/entities/job-application/testing';
import type { Job } from '@marketplace/entities/job/model';
import {
  jobMother,
  provideJobRepositoryFake,
} from '@marketplace/entities/job/testing';

/** Everything the parts of the job pages need. Tell the repositories what there is. */
export function provideCareersFakes({
  modules = [],
}: { readonly modules?: readonly string[] } = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ name: 'Tidewater', modules }),
    provideRouter([]),
    provideJobRepositoryFake(),
    provideJobApplicationRepositoryFake(),
  ]);
}

/** A job people can apply for, without a last day. */
export const openJobWith = (changes: Partial<Job>): Job =>
  jobMother.build({ status: 'open', closesAt: undefined, ...changes });
