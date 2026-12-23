import {
  FormAnswerLoader,
  FormAnswerRepository,
} from '@marketplace/entities/form-answer/data-access';
import {
  FORM_ANSWER_PLACE_OPTIONS,
  FORM_ANSWER_STATUSES,
  FormAnswer,
  formAnswerTitle,
} from '@marketplace/entities/form-answer/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load answers, and what is worth knowing about each. */
export const formAnswerData = recordData<FormAnswer>({
  loader: FormAnswerLoader,
  repository: FormAnswerRepository,
  label: 'Answer',
  failed: 'We couldn’t load the answers',
  titleOf: formAnswerTitle,
  sort: '-sentAt',
  statuses: FORM_ANSWER_STATUSES,
  choices: { status: FORM_ANSWER_STATUSES, place: FORM_ANSWER_PLACE_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'place', label: 'Where', kind: 'choice' },
    { name: 'sentAt', label: 'Sent', kind: 'date' },
  ],
});
