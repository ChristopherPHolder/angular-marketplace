import { Signal } from '@angular/core';
import { Observable } from 'rxjs';

export type RealtimeStatus =
  /** Nobody is listening, or we are on the server. */
  'off' | 'connecting' | 'connected';

/** What the backend says without being asked. `core/realtime/data-access` provides it. */
export abstract class Realtime {
  /** While it isn't `connected`, what is on the page may be out of date. */
  abstract readonly status: Signal<RealtimeStatus>;

  /**
   * Messages about a topic, such as `offer.accepted`. All topics share one
   * connection, which is open for as long as somebody is subscribed to any.
   */
  abstract on<Message>(topic: string): Observable<Message>;
}
