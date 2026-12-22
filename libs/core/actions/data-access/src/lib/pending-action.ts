import { Service, inject } from '@angular/core';
import { Action } from '@marketplace/core/actions/util';
import { BrowserStorage } from '@marketplace/core/storage/util';

interface Pending {
  readonly action: Action;
  readonly returnTo: string;
  readonly since: number;
}

const KEY = 'pending-action';
/** After this, whoever signs in on this computer probably means something else. */
const FORGET_AFTER = 30 * 60 * 1000;

/** What somebody asked for before they were sent away to sign in. */
@Service()
export class PendingAction {
  private readonly storage = inject(BrowserStorage);

  keep(action: Action, returnTo: string): void {
    const pending: Pending = { action, returnTo, since: Date.now() };
    this.storage.set(KEY, pending);
  }

  /** Gives it once, on the page where it was asked. */
  take(url: string): Action | undefined {
    const pending = this.storage.get<Pending>(KEY);
    if (pending?.returnTo !== url) return undefined;
    this.storage.remove(KEY);
    const isRecent = Date.now() - pending.since < FORGET_AFTER;
    return isRecent ? pending.action : undefined;
  }
}
