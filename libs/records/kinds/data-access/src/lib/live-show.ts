import {
  LiveShowLoader,
  LiveShowRepository,
} from '@marketplace/entities/live-show/data-access';
import {
  LIVE_SHOW_STATUSES,
  LiveShow,
  liveShowTitle,
} from '@marketplace/entities/live-show/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load live shows, and what is worth knowing about each. */
export const liveShowData = recordData<LiveShow>({
  loader: LiveShowLoader,
  repository: LiveShowRepository,
  label: 'Live show',
  failed: 'We couldn’t load the live shows',
  titleOf: liveShowTitle,
  sort: '-startsAt',
  statuses: LIVE_SHOW_STATUSES,
  choices: { status: LIVE_SHOW_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'startsAt', label: 'Starts', kind: 'date' },
    {
      name: 'minutes',
      label: 'Planned length',
      kind: 'number',
      measure: 'minute',
    },
  ],
});
