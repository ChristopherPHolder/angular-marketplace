import {
  ConsignmentLoader,
  ConsignmentRepository,
} from '@marketplace/entities/consignment/data-access';
import {
  CONSIGNMENT_STATUSES,
  Consignment,
  consignmentTitle,
} from '@marketplace/entities/consignment/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load consignments, and what is worth knowing about each. */
export const consignmentData = recordData<Consignment>({
  loader: ConsignmentLoader,
  repository: ConsignmentRepository,
  label: 'Consignment',
  failed: 'We couldn’t load the consignments',
  titleOf: consignmentTitle,
  sort: '-receivedAt',
  statuses: CONSIGNMENT_STATUSES,
  choices: { status: CONSIGNMENT_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'estimate', label: 'Estimate', kind: 'money' },
    { name: 'receivedAt', label: 'Received', kind: 'date' },
  ],
});
