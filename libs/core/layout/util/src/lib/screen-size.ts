import { Service, signal } from '@angular/core';
import { Screen } from '@marketplace/core/configuration/util';

/** Up to this width a screen counts as a phone. */
export const PHONE_MAX_WIDTH = 767;

/** The screen we are drawing for. `core/layout/data-access` keeps it up to date. */
@Service()
export class ScreenSize {
  private readonly size = signal<Screen>('desktop');

  readonly screen = this.size.asReadonly();

  use(screen: Screen): void {
    this.size.set(screen);
  }
}

/**
 * What the server can tell from a request. Browsers that send
 * `Sec-CH-UA-Mobile` say it themselves; for the others we read the user agent.
 */
export function guessScreen(header: (name: string) => string | null): Screen {
  const mobile = header('sec-ch-ua-mobile');
  if (mobile) return mobile === '?1' ? 'phone' : 'desktop';
  return /\b(iPhone|Mobi)/i.test(header('user-agent') ?? '')
    ? 'phone'
    : 'desktop';
}
