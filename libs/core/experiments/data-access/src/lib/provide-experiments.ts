import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { Experiments } from '@marketplace/core/experiments/util';
import { findVisitorId } from './visitor-id';

/**
 * Puts every visitor in the same groups on each visit, from their second page
 * on. Without it, all see the normal version.
 */
export function provideExperiments(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideEnvironmentInitializer(() =>
      inject(Experiments).useVisitor(findVisitorId()),
    ),
  ]);
}
