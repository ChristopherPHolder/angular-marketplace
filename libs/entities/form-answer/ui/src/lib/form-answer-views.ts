import { KindViews } from '@marketplace/core/kinds/util';
import {
  FormAnswer,
  FORM_ANSWER_KIND,
} from '@marketplace/entities/form-answer/model';
import { FormAnswerHighlight } from './form-answer-highlight/form-answer-highlight';

/** What only answers have, for the views and pages that all kinds share. */
export const FORM_ANSWER_VIEWS: KindViews<FormAnswer> = {
  kind: FORM_ANSWER_KIND,
  highlight: FormAnswerHighlight,
};
