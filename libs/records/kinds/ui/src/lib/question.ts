import {
  QuestionCard,
  QuestionHighlight,
  QuestionInspector,
  QuestionLabel,
  QuestionRow,
  QuestionWays,
} from '@marketplace/entities/question/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws questions. */
export const questionViews: RecordViews = {
  input: 'question',
  inputs: 'questions',
  ways: QuestionWays,
  row: QuestionRow,
  card: QuestionCard,
  label: QuestionLabel,
  inspector: QuestionInspector,
  looks: [QuestionLabel, QuestionHighlight, QuestionCard],
};
