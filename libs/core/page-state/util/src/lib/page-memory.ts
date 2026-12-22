import { isPlatformServer } from '@angular/common';
import {
  DestroyRef,
  PLATFORM_ID,
  Service,
  TransferState,
  inject,
  makeStateKey,
  signal,
} from '@angular/core';

/** What was shared under one name, and until when it is held. */
export interface Kept {
  readonly value?: unknown;
  readonly until?: string;
  readonly ranOut?: boolean;
}

/** What widgets added to the lists of a page: by list, then by who added it. */
export type SentLists = Readonly<
  Record<string, Readonly<Record<string, object>>>
>;

/** By page, then by the name of the key. */
type Pages = Readonly<Record<string, Readonly<Record<string, Kept>>>>;

interface Sent {
  readonly pages: Pages;
  readonly lists: Readonly<Record<string, SentLists>>;
}

const SENT = makeStateKey<Sent>('core-page-state');
/** So many pages somebody can come back to. */
const PAGES = 20;
/** A browser can't wait longer than this. */
const LONGEST = 2 ** 31 - 1;

/**
 * Remembers what was shared on the pages of this visit, so somebody who signs in
 * on the way comes back to what they chose. One per app, and the server makes an
 * app for every request.
 */
@Service()
export class PageMemory {
  private readonly transfer = inject(TransferState);
  private readonly isServer = isPlatformServer(inject(PLATFORM_ID));
  private readonly sent = this.transfer.get(SENT, { pages: {}, lists: {} });
  private readonly pages = signal<Pages>(this.sent.pages);
  private readonly lists = new Map(Object.entries(this.sent.lists));
  private readonly senders = new Set<() => readonly [string, SentLists]>();
  private readonly timers = new Map<string, ReturnType<typeof setTimeout>>();

  constructor() {
    if (this.isServer) {
      this.transfer.onSerialize(SENT, () => ({
        pages: this.pages(),
        lists: Object.fromEntries([...this.senders].map((send) => send())),
      }));
    }
    inject(DestroyRef).onDestroy(() => this.timers.forEach(clearTimeout));
  }

  read(page: string, name: string): Kept {
    return this.pages()[page]?.[name] ?? {};
  }

  /** @param onEnd is called when the time is up, unless something else was kept by then. */
  keep(page: string, name: string, kept: Kept, onEnd?: () => void): void {
    const timer = `${page} ${name}`;
    clearTimeout(this.timers.get(timer));
    this.timers.delete(timer);
    this.pages.update(({ [page]: before, ...others }) => ({
      ...Object.fromEntries(Object.entries(others).slice(1 - PAGES)),
      [page]: { ...before, [name]: kept },
    }));
    if (!kept.until || !onEnd || this.isServer) return;
    const left = Date.parse(kept.until) - Date.now();
    this.timers.set(
      timer,
      setTimeout(onEnd, Math.min(Math.max(0, left), LONGEST)),
    );
  }

  /** What the server drew the lists of this page with. Only for whoever takes over. */
  takeLists(page: string): SentLists {
    const lists = this.lists.get(page) ?? {};
    this.lists.delete(page);
    return lists;
  }

  /** On the server: what to send along when the page is done. */
  sendLists(send: () => readonly [page: string, lists: SentLists]): () => void {
    this.senders.add(send);
    return () => this.senders.delete(send);
  }
}
