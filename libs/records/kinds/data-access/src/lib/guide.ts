import {
  GuideLoader,
  GuideRepository,
} from '@marketplace/entities/guide/data-access';
import {
  GUIDE_KIND_OPTIONS,
  GUIDE_STATUSES,
  Guide,
  guideTitle,
} from '@marketplace/entities/guide/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load guides, and what is worth knowing about each. */
export const guideData = recordData<Guide>({
  loader: GuideLoader,
  repository: GuideRepository,
  label: 'Guide',
  failed: 'We couldn’t load the guides',
  titleOf: guideTitle,
  sort: '-publishedAt',
  statuses: GUIDE_STATUSES,
  choices: { status: GUIDE_STATUSES, kind: GUIDE_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
    { name: 'startsAt', label: 'Starts', kind: 'date' },
  ],
});
