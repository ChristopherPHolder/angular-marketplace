import { computed, inject } from '@angular/core';
import { ActionHandler, ActionState } from '@marketplace/core/actions/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { SavedSearchesStore } from './saved-searches-store';

/** Answers `search.save` for a `query`, written like `writtenSearch()` does. */
export const searchSave: ActionHandler = async ({ query, turnOn }) => {
  const store = inject(SavedSearchesStore);
  const notifications = inject(Notifications);
  try {
    if (!(await store.toggle(query, !!turnOn))) return;
    notifications.push({
      topic: 'search.saved',
      text: 'Saved. We tell you when something new fits.',
      tone: 'success',
      link: 'search/saved-searches',
    });
  } catch {
    notifications.push({
      topic: 'search.saved',
      text: 'That didn’t work. Try it again in a moment.',
      tone: 'danger',
    });
  }
};

/** Fills the bookmark of a search somebody saved. */
export const searchSaveState: ActionState = () => {
  const mine = inject(SavedSearchesStore).mine();
  const queries = computed(
    () =>
      new Set(
        mine.hasValue() ? mine.value().items.map(({ query }) => query) : [],
      ),
  );
  return ({ query }) => queries().has(query);
};
