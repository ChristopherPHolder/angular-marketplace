import {
  FormLoader,
  FormRepository,
} from '@marketplace/entities/form/data-access';
import {
  FORM_KIND_OPTIONS,
  FORM_STATUSES,
  Form,
  formTitle,
} from '@marketplace/entities/form/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load forms, and what is worth knowing about each. */
export const formData = recordData<Form>({
  loader: FormLoader,
  repository: FormRepository,
  label: 'Form',
  failed: 'We couldn’t load the forms',
  titleOf: formTitle,
  sort: '-updatedAt',
  statuses: FORM_STATUSES,
  choices: { status: FORM_STATUSES, kind: FORM_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
    { name: 'updatedAt', label: 'Changed', kind: 'date' },
  ],
});
