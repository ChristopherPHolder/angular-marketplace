import type { ProviderReview, ProviderReviewInput } from './reviews';
import type { ProductQuestion, ProductQuestionInput } from './questions';

/** What can be asked for, by its name in their addresses. */
export interface ReviewProviderRecords {
  readonly reviews: ProviderReview;
  readonly questions: ProductQuestion;
}
export type ReviewProviderResource = keyof ReviewProviderRecords;

/** What can be made and changed. */
export interface ReviewProviderInputs {
  readonly reviews: ProviderReviewInput;
  readonly questions: ProductQuestionInput;
}
