import {
  CoverLoader,
  CoverRepository,
} from '@marketplace/entities/cover/data-access';
import {
  COVER_STATUSES,
  Cover,
  coverTitle,
} from '@marketplace/entities/cover/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load covers, and what is worth knowing about each. */
export const coverData = recordData<Cover>({
  loader: CoverLoader,
  repository: CoverRepository,
  label: 'Cover',
  failed: 'We couldn’t load the covers',
  titleOf: coverTitle,
  sort: 'endsAt',
  statuses: COVER_STATUSES,
  choices: { status: COVER_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'premium', label: 'Premium', kind: 'money' },
    { name: 'startsAt', label: 'From', kind: 'date' },
  ],
});
