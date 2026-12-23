import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { User } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
} from '@marketplace/entities/user/testing';
import {
  ModerationSeed,
  provideModerationFakes,
} from '@marketplace/operations/moderation/testing';

/** What people reported, and what it is about. */
export interface ReportedSeed extends ModerationSeed {
  readonly people?: readonly User[];
}

/** Everything somebody needs to decide about reports. */
export const REPORTED_PERMISSIONS = [
  'operations.reported.view',
  'operations.reported.manage',
  'operations.moderation.manage',
  'operations.people.view',
  'operations.people.manage',
];

/** A market with reports, and a backend in memory: `providers: [provideReportedFakes({ reports: [] })]`. */
export function provideReportedFakes({
  people = [],
  permissions = REPORTED_PERMISSIONS,
  ...seed
}: ReportedSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideModerationFakes({ ...seed, permissions }),
    provideUserRepositoryFake(),
    provideEnvironmentInitializer(() =>
      inject(UserRepositoryFake).setUsers(people),
    ),
  ]);
}
