import { Service, inject } from '@angular/core';
import { Action, Actions } from '@marketplace/core/actions/util';
import { Session } from '@marketplace/core/session/util';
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

  /** Gives it once. With a url, only when that is where it was asked. */
  take(url?: string): Action | undefined {
    const pending = this.storage.get<Pending>(KEY);
    if (!pending || (url !== undefined && url !== pending.returnTo)) {
      return undefined;
    }
    this.storage.remove(KEY);
    const isRecent = Date.now() - pending.since < FORGET_AFTER;
    return isRecent ? pending.action : undefined;
  }
}

/**
 * Carries on with what somebody asked for before signing in. This happens by
 * itself when they come back to the page where they asked it. Call it, where
 * `inject()` works, after signing in without leaving that page.
 */
export async function resumePendingAction(): Promise<void> {
  const actions = inject(Actions);
  if (!inject(Session).isSignedIn()) return;
  const action = inject(PendingAction).take();
  if (action) await actions.run(action);
}
