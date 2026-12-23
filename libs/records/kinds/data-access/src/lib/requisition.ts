import {
  RequisitionLoader,
  RequisitionRepository,
} from '@marketplace/entities/requisition/data-access';
import {
  REQUISITION_STATUSES,
  Requisition,
  requisitionTitle,
} from '@marketplace/entities/requisition/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load requisitions, and what is worth knowing about each. */
export const requisitionData = recordData<Requisition>({
  loader: RequisitionLoader,
  repository: RequisitionRepository,
  label: 'Requisition',
  failed: 'We couldn’t load the requisitions',
  titleOf: requisitionTitle,
  sort: '-createdAt',
  statuses: REQUISITION_STATUSES,
  choices: { status: REQUISITION_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'unitPrice', label: 'Price of one', kind: 'money' },
    { name: 'createdAt', label: 'Asked on', kind: 'date' },
  ],
});
