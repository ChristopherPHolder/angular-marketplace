import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { DestroyRef, PLATFORM_ID, Service, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Consent } from '@marketplace/core/consent/util';
import {
  CameFrom,
  Tracked,
  TrackedEvent,
  Tracker,
  cameFrom,
} from '@marketplace/core/tracking/util';

const SEND_AFTER = 5000;
const SEND_AT = 20;
/** The server takes no more at once. */
const MOST = 100;

/**
 * Collects events and sends them together, also when somebody leaves the page.
 * Sends nothing from the server, where nobody sees or clicks anything, nor for
 * people who didn't agree to it. Until they answer it all stays in this tab: how
 * somebody got here is over by the time they say yes.
 */
@Service({ autoProvided: false })
export class BeaconTracker extends Tracker {
  private readonly document = inject(DOCUMENT);
  private readonly navigator = isPlatformBrowser(inject(PLATFORM_ID))
    ? this.document.defaultView?.navigator
    : undefined;
  private readonly consent = inject(Consent);
  private readonly market = inject(MarketStore);
  private from: CameFrom = 'direct';
  private waiting: TrackedEvent[] = [];
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    super();
    if (!this.navigator) return;
    // Now, because later the address is another one.
    const { location, referrer } = this.document;
    this.from = cameFrom(location.href, referrer);
    const sendWhenHidden = () => {
      if (this.document.visibilityState === 'hidden') this.send();
    };
    this.document.addEventListener('visibilitychange', sendWhenHidden);
    inject(DestroyRef).onDestroy(() => {
      this.document.removeEventListener('visibilitychange', sendWhenHidden);
      this.send();
    });
  }

  track(event: TrackedEvent): void {
    if (!this.navigator || this.isRefused()) return;
    if (this.waiting.length < MOST) this.waiting.push(event);
    if (this.waiting.length >= SEND_AT) this.send();
    else this.timer ??= setTimeout(() => this.send(), SEND_AFTER);
  }

  private isRefused(): boolean {
    const { answer, browserRefuses } = this.consent;
    const isUndecided = !answer() && !browserRefuses;
    return !isUndecided && !this.consent.isAllowed('measuring');
  }

  private send(): void {
    clearTimeout(this.timer);
    this.timer = undefined;
    if (this.isRefused()) this.waiting = [];
    if (!this.waiting.length || !this.consent.isAllowed('measuring')) return;
    const tracked: Tracked = { from: this.from, events: this.waiting };
    this.waiting = [];
    const { market } = this.market.configuration();
    if (!market) return;
    // Unlike a normal request, this one survives leaving the page.
    this.navigator?.sendBeacon?.(
      `/api/markets/${market}/tracking`,
      JSON.stringify(tracked),
    );
  }
}
