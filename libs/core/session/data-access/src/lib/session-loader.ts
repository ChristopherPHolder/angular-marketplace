import { isPlatformBrowser, isPlatformServer } from '@angular/common';
import {
  DestroyRef,
  PLATFORM_ID,
  Service,
  TransferState,
  inject,
  makeStateKey,
} from '@angular/core';
import { ApiClient, ApiError } from '@marketplace/core/api/util';
import { Session, SessionUser } from '@marketplace/core/session/util';

/** `null` is a visitor. */
type CurrentUser = SessionUser | null;

const SENT_BY_SERVER = makeStateKey<CurrentUser>('session');

/** Keeps `Session` in step with the backend, in every tab. */
@Service({ autoProvided: false })
export class SessionLoader {
  private readonly api = inject(ApiClient);
  private readonly session = inject(Session);
  private readonly transferState = inject(TransferState);
  private readonly isServer = isPlatformServer(inject(PLATFORM_ID));
  private readonly otherTabs = this.connectTabs();
  /** Goes up with every change, to recognize an answer that comes too late. */
  private version = 0;

  /** Called once by `provideSession()`, before the first page opens. */
  async start(): Promise<void> {
    const sent = this.transferState.get(SENT_BY_SERVER, undefined);
    if (sent !== undefined) {
      this.transferState.remove(SENT_BY_SERVER);
      this.session.use(sent ?? undefined);
      return;
    }
    try {
      await this.refresh();
      if (!this.isServer) return;
      this.transferState.set(SENT_BY_SERVER, this.session.user() ?? null);
    } catch {
      // Without an answer everyone is a visitor, and the page still opens.
    }
  }

  /** Asks the backend again, such as after it refused something. */
  async refresh(): Promise<void> {
    const version = ++this.version;
    const user = await this.load();
    if (version === this.version) this.session.use(user ?? undefined);
  }

  /** Somebody signed in, signed out or switched company in this tab. */
  use(user: SessionUser | undefined): void {
    this.version++;
    this.session.use(user);
    this.otherTabs?.postMessage('changed');
  }

  private async load(): Promise<CurrentUser> {
    try {
      return await this.api.get<CurrentUser>('session');
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) return null;
      throw error;
    }
  }

  private connectTabs(): BroadcastChannel | undefined {
    if (
      !isPlatformBrowser(inject(PLATFORM_ID)) ||
      typeof BroadcastChannel === 'undefined'
    ) {
      return undefined;
    }
    const channel = new BroadcastChannel('marketplace:session');
    channel.onmessage = () => {
      // When this fails, the next request to the backend shows who it is.
      this.refresh().catch(() => undefined);
    };
    inject(DestroyRef).onDestroy(() => channel.close());
    return channel;
  }
}
