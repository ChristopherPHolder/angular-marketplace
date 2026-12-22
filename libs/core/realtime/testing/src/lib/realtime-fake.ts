import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
  signal,
} from '@angular/core';
import { Realtime, RealtimeStatus } from '@marketplace/core/realtime/util';
import { Observable, Subject, filter, finalize, map } from 'rxjs';

/**
 * The test is the backend: `realtime.emit('offer.accepted', { id: 7 })`.
 * Connected from the start.
 */
@Service({ autoProvided: false })
export class RealtimeFake extends Realtime {
  private readonly sent = new Subject<{ topic: string; message: unknown }>();
  private readonly listeners = new Map<string, number>();

  readonly status = signal<RealtimeStatus>('connected');

  on<Message>(topic: string): Observable<Message> {
    return new Observable<Message>((subscriber) => {
      this.count(topic, 1);
      return this.sent
        .pipe(
          filter((one) => one.topic === topic),
          map(({ message }) => message as Message),
          finalize(() => this.count(topic, -1)),
        )
        .subscribe(subscriber);
    });
  }

  /** Fails when nobody listens, which mostly means a typing mistake or a late test. */
  emit(topic: string, message: unknown): void {
    if (!this.isHeard(topic)) {
      const heard = [...this.listeners.keys()].join(', ') || 'nothing';
      throw new Error(`Nobody listens to "${topic}", only to: ${heard}`);
    }
    this.sent.next({ topic, message });
  }

  /** Whether the code under test listens to it at the moment. */
  isHeard(topic: string): boolean {
    return this.listeners.has(topic);
  }

  private count(topic: string, change: 1 | -1): void {
    const count = (this.listeners.get(topic) ?? 0) + change;
    if (count > 0) this.listeners.set(topic, count);
    else this.listeners.delete(topic);
  }
}

export function provideRealtimeFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    RealtimeFake,
    { provide: Realtime, useExisting: RealtimeFake },
  ]);
}
