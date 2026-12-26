import { inject } from '@angular/core';
import { ActionHandler } from '@marketplace/core/actions/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { QuestionsStore } from './questions-store';

/** Answers `question.ask`: what somebody wrote before they signed in. */
export const questionAsk: ActionHandler = async ({ listingId, text }) => {
  const store = inject(QuestionsStore);
  const notifications = inject(Notifications);
  try {
    await store.ask(listingId, text);
    notifications.push({
      topic: 'question.ask',
      text: 'Your question is on its way',
      tone: 'success',
    });
  } catch {
    notifications.push({
      topic: 'question.ask',
      text: 'That didn’t work. Try it again in a moment.',
      tone: 'danger',
    });
  }
};
