import { isPlatformBrowser } from '@angular/common';
import {
  DOCUMENT,
  DestroyRef,
  PLATFORM_ID,
  Service,
  afterNextRender,
  effect,
  inject,
  signal,
} from '@angular/core';
import { ApiClient, ApiError } from '@marketplace/core/api/util';
import {
  OfflineQueue,
  OfflineWrite,
  addWrite,
} from '@marketplace/core/offline/util';

const TRY_AGAIN_AFTER = 15_000;

/**
 * Keeps changes for as long as the page is open, and asks before it closes.
 * Not longer: the next person on this device mustn't send them as themselves.
 */
@Service({ autoProvided: false })
export class RetryingQueue extends OfflineQueue {
  private readonly api = inject(ApiClient);
  private readonly online = signal(true);
  private readonly writes = signal<readonly OfflineWrite[]>([]);
  private readonly failed = signal<readonly OfflineWrite[]>([]);
  /** The newest change per path, of those that are being sent directly. */
  private readonly newest = new Map<string, OfflineWrite>();
  private isSending = false;
  private retry: ReturnType<typeof setTimeout> | undefined;

  readonly isOnline = this.online.asReadonly();
  readonly waiting = this.writes.asReadonly();
  readonly refused = this.failed.asReadonly();

  constructor() {
    super();
    const { defaultView: view } = inject(DOCUMENT);
    if (!view || !isPlatformBrowser(inject(PLATFORM_ID))) return;
    this.followConnection(view);
    this.askBeforeClosing(view);
    inject(DestroyRef).onDestroy(() => clearTimeout(this.retry));
  }

  async send(write: OfflineWrite): Promise<'sent' | 'waiting'> {
    // Never overtake an older change that still waits.
    if (this.online() && this.writes().length === 0) {
      this.newest.set(write.path, write);
      try {
        await this.request(write);
        return 'sent';
      } catch (error) {
        if (!isWorthRepeating(error)) throw error;
        // Sending it later would undo what somebody chose in the meantime.
        if (this.newest.get(write.path) !== write) return 'sent';
      }
    }
    this.writes.update((waiting) => addWrite(waiting, write));
    this.sendLater();
    return 'waiting';
  }

  dismissRefused(): void {
    this.failed.set([]);
  }

  private async sendWaiting(): Promise<void> {
    clearTimeout(this.retry);
    this.retry = undefined;
    if (this.isSending) return;
    this.isSending = true;
    try {
      for (let next = this.next(); next; next = this.next()) {
        await this.sendOne(next);
      }
    } catch {
      this.sendLater();
    } finally {
      this.isSending = false;
    }
  }

  private next(): OfflineWrite | undefined {
    return this.online() ? this.writes()[0] : undefined;
  }

  private async sendOne(write: OfflineWrite): Promise<void> {
    try {
      await this.request(write);
    } catch (error) {
      if (isWorthRepeating(error)) throw error;
      this.failed.update((failed) => [...failed, write]);
    }
    // Unless it was replaced by a newer change while it was on its way.
    this.writes.update((waiting) => waiting.filter((one) => one !== write));
  }

  private sendLater(): void {
    // Without a connection there is no point: `online` starts it.
    if (!this.online()) return;
    this.retry ??= setTimeout(() => this.sendWaiting(), TRY_AGAIN_AFTER);
  }

  private request(write: OfflineWrite): Promise<unknown> {
    return write.method === 'PUT'
      ? this.api.put(write.path, write.body)
      : this.api.delete(write.path);
  }

  private followConnection(view: Window): void {
    const update = () => {
      this.online.set(view.navigator.onLine);
      if (this.online()) this.sendWaiting();
    };
    view.addEventListener('online', update);
    view.addEventListener('offline', update);
    inject(DestroyRef).onDestroy(() => {
      view.removeEventListener('online', update);
      view.removeEventListener('offline', update);
    });
    // Later, because the page has to start the way the server sent it.
    afterNextRender(update);
  }

  private askBeforeClosing(view: Window): void {
    const ask = (event: Event) => event.preventDefault();
    // Only while needed: having it slows down going back to a page.
    effect((onCleanup) => {
      if (this.writes().length === 0) return;
      view.addEventListener('beforeunload', ask);
      onCleanup(() => view.removeEventListener('beforeunload', ask));
    });
  }
}

function isWorthRepeating(error: unknown): boolean {
  return error instanceof ApiError && error.isTemporary;
}
