import { Service, computed, signal } from '@angular/core';

/** The person using the app. Never holds a token: the session is a cookie only the server reads. */
export interface SessionUser {
  readonly id: string;
  readonly name: string;
  /** The company they act for, if any. */
  readonly organization?: string;
  /** What they may do in this market, such as `listing.publish`. Decided by the backend. */
  readonly permissions: readonly string[];
  /** Groups the backend counts them to, such as `regulars`, for what a page shows them. */
  readonly audiences?: readonly string[];
}

/** Who is using the app. `core/session/data-access` keeps it up to date. */
@Service()
export class Session {
  private readonly current = signal<SessionUser | undefined>(undefined);

  readonly user = this.current.asReadonly();
  readonly isSignedIn = computed(() => this.current() !== undefined);

  use(user: SessionUser | undefined): void {
    this.current.set(user);
  }
}
