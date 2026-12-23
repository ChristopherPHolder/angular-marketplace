import {
  FormAnswerCard,
  FormAnswerHighlight,
  FormAnswerInspector,
  FormAnswerLabel,
  FormAnswerRow,
  FormAnswerWays,
} from '@marketplace/entities/form-answer/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws answers. */
export const formAnswerViews: RecordViews = {
  input: 'formAnswer',
  inputs: 'formAnswers',
  ways: FormAnswerWays,
  row: FormAnswerRow,
  card: FormAnswerCard,
  label: FormAnswerLabel,
  inspector: FormAnswerInspector,
  looks: [FormAnswerLabel, FormAnswerHighlight, FormAnswerCard],
};
