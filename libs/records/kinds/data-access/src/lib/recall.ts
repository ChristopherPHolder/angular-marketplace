import {
  RecallLoader,
  RecallRepository,
} from '@marketplace/entities/recall/data-access';
import {
  RECALL_REMEDY_OPTIONS,
  RECALL_RISK_OPTIONS,
  RECALL_STATUSES,
  Recall,
  recallTitle,
} from '@marketplace/entities/recall/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load recalls, and what is worth knowing about each. */
export const recallData = recordData<Recall>({
  loader: RecallLoader,
  repository: RecallRepository,
  label: 'Recall',
  failed: 'We couldn’t load the recalls',
  titleOf: recallTitle,
  sort: '-startedAt',
  statuses: RECALL_STATUSES,
  choices: {
    status: RECALL_STATUSES,
    risk: RECALL_RISK_OPTIONS,
    remedy: RECALL_REMEDY_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'risk', label: 'Risk', kind: 'choice' },
    { name: 'startedAt', label: 'Started', kind: 'date' },
  ],
});
