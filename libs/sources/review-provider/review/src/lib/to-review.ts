import { ourWord } from '@marketplace/core/sources/util';
import {
  ProviderReview,
  ProviderReviewInput,
  REVIEW_STATUS_WORDS,
  fromOwnId,
  fromTen,
  toTen,
  fromAddress,
  toAddress,
} from '@marketplace/sources/review-provider/connection';
import type { Review, ReviewDraft } from '@marketplace/entities/review/model';

/** What a buyer thought of it. As a review of ours. */
export function toReview(providerReview: ProviderReview): Review {
  return {
    id: fromOwnId(providerReview.id),
    status: ourWord(REVIEW_STATUS_WORDS, providerReview.status, 'pending'),
    rating: fromTen(providerReview.score),
    title: providerReview.headline,
    text: providerReview.body,
    authorId: providerReview.reviewer_ref,
    authorName: providerReview.reviewer_name,
    listingId: providerReview.product_ref,
    listingName: providerReview.product_name,
    sellerId: providerReview.merchant_ref,
    sellerName: providerReview.merchant_name,
    pictures: providerReview.photos.map(fromAddress),
    verified: providerReview.verified_purchase,
    helpful: providerReview.helpful_votes,
    answer: providerReview.merchant_reply ?? undefined,
    writtenAt: providerReview.submitted_at,
  };
}

export function fromReview(review: ReviewDraft): ProviderReviewInput {
  return {
    status: REVIEW_STATUS_WORDS[review.status ?? 'pending'],
    score: toTen(review.rating),
    headline: review.title,
    body: review.text,
    reviewer_ref: review.authorId,
    product_ref: review.listingId,
    merchant_ref: review.sellerId,
    photos: review.pictures.map(toAddress),
    merchant_reply: review.answer ?? null,
    ...(review.verified !== undefined && {
      verified_purchase: review.verified,
    }),
    ...(review.helpful !== undefined && { helpful_votes: review.helpful }),
  };
}
