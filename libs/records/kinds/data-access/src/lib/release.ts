import {
  ReleaseLoader,
  ReleaseRepository,
} from '@marketplace/entities/release/data-access';
import {
  RELEASE_KIND_OPTIONS,
  RELEASE_STATUSES,
  Release,
  releaseTitle,
} from '@marketplace/entities/release/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load releases, and what is worth knowing about each. */
export const releaseData = recordData<Release>({
  loader: ReleaseLoader,
  repository: ReleaseRepository,
  label: 'Release',
  failed: 'We couldn’t load the releases',
  titleOf: releaseTitle,
  sort: '-plannedAt',
  statuses: RELEASE_STATUSES,
  choices: { status: RELEASE_STATUSES, kind: RELEASE_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'What', kind: 'choice' },
    { name: 'plannedAt', label: 'Planned for', kind: 'date' },
  ],
});
