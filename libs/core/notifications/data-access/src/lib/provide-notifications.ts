import {
  EnvironmentProviders,
  computed,
  effect,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
  untracked,
} from '@angular/core';
import {
  NOTIFICATION_TOPIC,
  NotificationMessage,
  NotificationPreferences,
  Notifications,
  deliveriesOf,
} from '@marketplace/core/notifications/util';
import { Realtime } from '@marketplace/core/realtime/util';
import { Session } from '@marketplace/core/session/util';
import { KeptPreferences } from './kept-preferences';

/**
 * Passes on what the backend sends to whoever is signed in, and only into the
 * inbox when they don't want to be disturbed. Visitors get no
 * live connection: there is nothing personal to tell them.
 */
export function provideNotifications(): EnvironmentProviders {
  return makeEnvironmentProviders([
    KeptPreferences,
    { provide: NotificationPreferences, useExisting: KeptPreferences },
    provideEnvironmentInitializer(passOnMessages),
  ]);
}

function passOnMessages(): void {
  const notifications = inject(Notifications);
  const realtime = inject(Realtime);
  const session = inject(Session);
  const preferences = inject(NotificationPreferences);
  const person = computed(() => session.user()?.id);

  effect((onCleanup) => {
    if (person() === undefined) return;
    const seen = new Set<string>();
    const messages = untracked(() =>
      realtime
        .on<NotificationMessage>(NOTIFICATION_TOPIC)
        .subscribe((message) => {
          if (!isMessage(message) || seen.has(message.id)) return;
          seen.add(message.id);
          const isWanted = deliveriesOf(
            message.topic,
            untracked(preferences.current),
            new Date(),
          ).some(({ channel }) => channel === 'screen');
          notifications.push(message, isWanted ? undefined : 'inbox');
        }),
    );
    onCleanup(() => {
      messages.unsubscribe();
      // The next person on this computer shouldn't read them.
      for (const { id } of untracked(notifications.open)) {
        notifications.dismiss(id);
      }
    });
  });
}

/** It comes from outside, so it can be anything. */
function isMessage(message: Partial<NotificationMessage> | null): boolean {
  return [message?.id, message?.topic, message?.text].every(
    (value) => typeof value === 'string' && value !== '',
  );
}
