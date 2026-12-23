import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import {
  CASE_PRIORITY_OPTIONS,
  CASE_STATUSES,
  CASE_TOPIC_OPTIONS,
  Case,
  caseTitle,
} from '@marketplace/entities/case/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load cases, and what is worth knowing about each. */
export const caseData = recordData<Case>({
  loader: CaseLoader,
  repository: CaseRepository,
  label: 'Case',
  failed: 'We couldn’t load the cases',
  titleOf: caseTitle,
  sort: '-updatedAt',
  statuses: CASE_STATUSES,
  choices: {
    status: CASE_STATUSES,
    topic: CASE_TOPIC_OPTIONS,
    priority: CASE_PRIORITY_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'topic', label: 'Topic', kind: 'choice' },
    { name: 'openedAt', label: 'Opened', kind: 'date' },
  ],
});
