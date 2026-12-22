import { randomUUID } from 'node:crypto';
import {
  NOTIFICATION_TOPIC,
  NewNotification,
} from '@marketplace/core/notifications/util';

/** One open connection. */
export interface Listener {
  readonly personId: string;
  readonly sessionId: string;
  readonly send: (topic: string, message: unknown) => void;
  readonly close: () => void;
}

/** Everybody who is looking at the app right now, and what they should hear. */
export class LiveHub {
  private readonly listeners = new Set<Listener>();

  /** @returns stops it */
  add(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  countFor(personId: string): number {
    return this.of(personId).length;
  }

  send(personId: string, topic: string, message: unknown): void {
    for (const listener of this.of(personId)) listener.send(topic, message);
  }

  notify(personId: string, notification: NewNotification): void {
    this.send(personId, NOTIFICATION_TOPIC, {
      ...notification,
      id: randomUUID(),
    });
  }

  closeSession(sessionId: string): void {
    for (const listener of this.listeners) {
      if (listener.sessionId === sessionId) listener.close();
    }
  }

  closeAll(): void {
    for (const listener of this.listeners) listener.close();
  }

  private of(personId: string): Listener[] {
    return [...this.listeners].filter((one) => one.personId === personId);
  }
}
