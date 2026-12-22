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
  Notifications,
} from '@marketplace/core/notifications/util';
import { Realtime } from '@marketplace/core/realtime/util';
import { Session } from '@marketplace/core/session/util';

/**
 * Passes on what the backend sends to whoever is signed in. Visitors get no
 * live connection: there is nothing personal to tell them.
 */
export function provideNotifications(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideEnvironmentInitializer(passOnMessages),
  ]);
}

function passOnMessages(): void {
  const notifications = inject(Notifications);
  const realtime = inject(Realtime);
  const session = inject(Session);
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
          notifications.push(message);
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
