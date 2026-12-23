import {
  QuestionLoader,
  QuestionRepository,
} from '@marketplace/entities/question/data-access';
import {
  QUESTION_STATUSES,
  Question,
  questionTitle,
} from '@marketplace/entities/question/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load questions, and what is worth knowing about each. */
export const questionData = recordData<Question>({
  loader: QuestionLoader,
  repository: QuestionRepository,
  label: 'Question',
  failed: 'We couldn’t load the questions',
  titleOf: questionTitle,
  sort: '-askedAt',
  statuses: QUESTION_STATUSES,
  choices: { status: QUESTION_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'askedAt', label: 'Asked', kind: 'date' },
    { name: 'helpful', label: 'Found helpful', kind: 'number' },
  ],
});
