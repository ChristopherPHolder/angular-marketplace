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
  computed,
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

  private readonly pretended = signal<number | undefined>(undefined);

  readonly now = computed(() => this.pretended() ?? this.time());

  constructor() {
    const destroyed = inject(DestroyRef);
    afterNextRender(() => {
      this.time.set(thisMinute());
      const timer = setInterval(() => this.time.set(thisMinute()), MINUTE);
      destroyed.onDestroy(() => clearInterval(timer));
    });
  }

  /** For a preview, which can show a day that is still to come. */
  pretend(moment: number | undefined): void {
    this.pretended.set(moment);
  }

  private start(): number {
    const transfer = inject(TransferState);
    const now = transfer.get(DRAWN_AT, thisMinute());
    if (isPlatformServer(inject(PLATFORM_ID))) transfer.set(DRAWN_AT, now);
    return now;
  }
}
