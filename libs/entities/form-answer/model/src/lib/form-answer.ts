import type { FormValues } from '@marketplace/core/forms/util';
import type { FormAnswerPlace, FormAnswerStatus } from './form-answer-options';

/** One answer, whichever source it comes from. */
export interface FormAnswer {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: FormAnswerStatus;
  readonly formId: string;
  readonly formName: string;
  readonly from: string;
  readonly personId?: string;
  readonly personName?: string;
  readonly values: FormValues;
  readonly place: FormAnswerPlace;
  /** In seconds. */
  readonly seconds: number;
  readonly note?: string;
  readonly sentAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type FormAnswerDraft = Omit<
  FormAnswer,
  'id' | 'formName' | 'personName' | 'sentAt' | 'status'
> & {
  /** Without it, a new one starts as `new`. */
  readonly status?: FormAnswerStatus;
};
