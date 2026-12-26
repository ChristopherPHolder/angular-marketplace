import { inject } from '@angular/core';
import { ActionHandler, ActionState } from '@marketplace/core/actions/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { HelpfulReviews } from './helpful-reviews';

/** Answers `review.helped` for a `reviewId`. */
export const reviewHelped: ActionHandler = async ({ reviewId, turnOn }) => {
  const reviews = inject(HelpfulReviews);
  const notifications = inject(Notifications);
  try {
    await reviews.toggle(reviewId, !!turnOn);
  } catch {
    notifications.push({
      topic: 'review.helped',
      text: 'That didn’t work. Try it again in a moment.',
      tone: 'danger',
    });
  }
};

/** Fills the thumb of a review that helped them. */
export const reviewHelpedState: ActionState = () => {
  const reviews = inject(HelpfulReviews);
  return ({ reviewId }) => reviews.has(reviewId);
};
