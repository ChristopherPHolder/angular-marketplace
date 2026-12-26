import { ourWord } from '@marketplace/core/sources/util';
import {
  ProductQuestion,
  ProductQuestionInput,
  QUESTION_STATUS_WORDS,
  fromOwnId,
} from '@marketplace/sources/review-provider/connection';
import type {
  Question,
  QuestionDraft,
} from '@marketplace/entities/question/model';

/** What somebody wants to know before they buy. As a question of ours. */
export function toQuestion(productQuestion: ProductQuestion): Question {
  return {
    id: fromOwnId(productQuestion.id),
    status: ourWord(QUESTION_STATUS_WORDS, productQuestion.status, 'open'),
    text: productQuestion.body,
    askedById: productQuestion.asker_ref,
    askedByName: productQuestion.asker_name,
    listingId: productQuestion.product_ref,
    listingName: productQuestion.product_name,
    answer: productQuestion.answer ?? undefined,
    answeredById: productQuestion.answerer_ref ?? undefined,
    answeredByName: productQuestion.answerer_name ?? undefined,
    helpful: productQuestion.helpful_votes,
    askedAt: productQuestion.asked_at,
    answeredAt: productQuestion.answered_at ?? undefined,
  };
}

export function fromQuestion(question: QuestionDraft): ProductQuestionInput {
  return {
    status: QUESTION_STATUS_WORDS[question.status ?? 'open'],
    body: question.text,
    asker_ref: question.askedById,
    product_ref: question.listingId,
    answer: question.answer ?? null,
    answerer_ref: question.answeredById ?? null,
    ...(question.helpful !== undefined && { helpful_votes: question.helpful }),
    ...(question.answeredAt && { answered_at: question.answeredAt }),
  };
}
