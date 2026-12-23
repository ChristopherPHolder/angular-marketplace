import {
  SeasonLoader,
  SeasonRepository,
} from '@marketplace/entities/season/data-access';
import {
  SEASON_STATUSES,
  Season,
  seasonTitle,
} from '@marketplace/entities/season/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load season tickets, and what is worth knowing about each. */
export const seasonData = recordData<Season>({
  loader: SeasonLoader,
  repository: SeasonRepository,
  label: 'Season ticket',
  failed: 'We couldn’t load the season tickets',
  titleOf: seasonTitle,
  sort: '-startsAt',
  statuses: SEASON_STATUSES,
  choices: { status: SEASON_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'startsAt', label: 'Sold from', kind: 'date' },
    { name: 'discount', label: 'Less than single tickets', kind: 'percentage' },
  ],
});
