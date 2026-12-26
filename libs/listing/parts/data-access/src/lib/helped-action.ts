import { inject } from '@angular/core';
import { ActionHandler, ActionState } from '@marketplace/core/actions/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { HelpedKind } from '@marketplace/listing/parts/util';
import { HelpedStore } from './helped-store';

/** Answers `review.helped` or `question.helped` for an `id`. */
export const helpedAction =
  (kind: HelpedKind): ActionHandler =>
  async ({ id, turnOn }) => {
    const helped = inject(HelpedStore);
    const notifications = inject(Notifications);
    try {
      await helped.toggle(kind, id, !!turnOn);
    } catch {
      notifications.push({
        topic: `${kind}.helped`,
        text: 'That didn’t work. Try it again in a moment.',
        tone: 'danger',
      });
    }
  };

/** Fills the thumb of what helped them. */
export const helpedState =
  (kind: HelpedKind): ActionState =>
  () => {
    const helped = inject(HelpedStore);
    return ({ id }) => helped.has(kind, id);
  };
