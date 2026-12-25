import { KindViews } from '@marketplace/core/kinds/util';
import { Question, QUESTION_KIND } from '@marketplace/entities/question/model';
import { QuestionHighlight } from './question-highlight/question-highlight';

/** What only questions have, for the views and pages that all kinds share. */
export const QUESTION_VIEWS: KindViews<Question> = {
  kind: QUESTION_KIND,
  highlight: QuestionHighlight,
};
