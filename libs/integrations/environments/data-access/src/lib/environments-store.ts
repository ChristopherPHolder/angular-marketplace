import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Release, ReleaseDraft } from '@marketplace/entities/release/model';
import {
  ReleaseLoader,
  ReleaseRepository,
} from '@marketplace/entities/release/data-access';
import { SourceConnectionLoader } from '@marketplace/entities/source-connection/data-access';

/** Test and live setups of the integrations. */
@Service()
export class EnvironmentsStore extends KindStore<Release, ReleaseDraft> {
  protected readonly domain = 'integrations/environments';
  protected readonly loader = inject(ReleaseLoader);
  protected readonly repository = inject(ReleaseRepository);
  protected override readonly moves = [
    'rolling',
    'live',
    'rolled-back',
    'cancelled',
  ] as const;
  readonly sourceConnections = moreOf(SourceConnectionLoader);
  readonly sourceConnection = oneOf(SourceConnectionLoader);
}
