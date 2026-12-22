import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { DestroyRef, PLATFORM_ID, Service, inject } from '@angular/core';
import { TrackedEvent, Tracker } from '@marketplace/core/tracking/util';

const URL = '/api/tracking';
const SEND_AFTER = 5000;
const SEND_AT = 20;

/**
 * Collects events and sends them together, also when somebody leaves the page.
 * Sends nothing from the server, where nobody sees or clicks anything, nor for
 * people whose browser asks not to be followed.
 */
@Service({ autoProvided: false })
export class BeaconTracker extends Tracker {
  private readonly document = inject(DOCUMENT);
  private readonly navigator = isPlatformBrowser(inject(PLATFORM_ID))
    ? this.document.defaultView?.navigator
    : undefined;
  private readonly mayTrack =
    this.navigator !== undefined && !asksForPrivacy(this.navigator);
  private waiting: TrackedEvent[] = [];
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    super();
    if (!this.mayTrack) return;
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
    if (!this.mayTrack) return;
    this.waiting.push(event);
    if (this.waiting.length >= SEND_AT) this.send();
    else this.timer ??= setTimeout(() => this.send(), SEND_AFTER);
  }

  private send(): void {
    clearTimeout(this.timer);
    this.timer = undefined;
    if (!this.waiting.length) return;
    // Unlike a normal request, this one survives leaving the page.
    this.navigator?.sendBeacon?.(URL, JSON.stringify(this.waiting));
    this.waiting = [];
  }
}

function asksForPrivacy(
  navigator: Navigator & { readonly globalPrivacyControl?: boolean },
): boolean {
  return navigator.globalPrivacyControl === true;
}
