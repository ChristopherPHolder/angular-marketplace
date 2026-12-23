import { isPlatformServer } from '@angular/common';
import {
  DestroyRef,
  PLATFORM_ID,
  Service,
  TransferState,
  afterNextRender,
  inject,
  makeStateKey,
  signal,
} from '@angular/core';

const DRAWN_AT = makeStateKey<number>('core-drawn-at');
const MINUTE = 60_000;

const thisMinute = () => Math.floor(Date.now() / MINUTE) * MINUTE;

/**
 * What time it is for a page. A browser starts with the moment the server drew
 * it, so both agree on what is there, and then goes on with its own. In whole
 * minutes, so that a page drawn twice is the same.
 */
@Service()
export class PageClock {
  private readonly time = signal(this.start());

  readonly now = this.time.asReadonly();

  constructor() {
    const destroyed = inject(DestroyRef);
    afterNextRender(() => {
      this.time.set(thisMinute());
      const timer = setInterval(() => this.time.set(thisMinute()), MINUTE);
      destroyed.onDestroy(() => clearInterval(timer));
    });
  }

  private start(): number {
    const transfer = inject(TransferState);
    const now = transfer.get(DRAWN_AT, thisMinute());
    if (isPlatformServer(inject(PLATFORM_ID))) transfer.set(DRAWN_AT, now);
    return now;
  }
}
