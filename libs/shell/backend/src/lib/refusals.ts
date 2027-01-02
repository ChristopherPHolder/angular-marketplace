import { isPlatformBrowser } from '@angular/common';
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { Injector, PLATFORM_ID, Service, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { SessionLoader } from '@marketplace/core/session/data-access';
import { Session } from '@marketplace/core/session/util';
import { tap } from 'rxjs';

/** What happens when the backend says no: 401 is "who are you?", 403 is "not you". */
export const answerRefusals: HttpInterceptorFn = (request, next) => {
  const refusals = inject(Refusals);
  // Signing in with the wrong password is refused too, and the page explains that.
  // What an agent may not do, it is told itself.
  if (/^\/api\/(session|mcp)\b/.test(request.url)) return next(request);
  return next(request).pipe(
    tap({
      error: (error: unknown) => {
        if (!(error instanceof HttpErrorResponse)) return;
        const isWrite = request.method !== 'GET';
        if (error.status === 401) void refusals.signIn(isWrite);
        if (error.status === 403) void refusals.reload(isWrite);
      },
    }),
  );
};

@Service()
export class Refusals {
  private readonly injector = inject(Injector);
  private readonly router = inject(Router);
  private readonly market = inject(MarketStore);
  private readonly session = inject(Session);
  private readonly notifications = inject(Notifications);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private reloading: Promise<void> | undefined;

  /**
   * The session is over. Somebody who was doing something signs in and comes
   * back. Somebody who was only looking can go on as a visitor.
   */
  async signIn(isWrite: boolean): Promise<void> {
    if (!this.isBrowser) return;
    if (this.session.isSignedIn()) await this.refresh();
    if (!isWrite || this.session.isSignedIn()) return;
    const { market } = this.market.configuration();
    await this.router.navigate(['/', market, 'sign-in'], {
      queryParams: { returnTo: this.router.url },
    });
  }

  /** What they may do has changed, so the page has to know as well. */
  async reload(isWrite: boolean): Promise<void> {
    if (!this.isBrowser) return;
    if (isWrite) {
      this.notifications.push({
        topic: 'session.refused',
        text: "You can't do this here. Ask whoever manages your account for access.",
        tone: 'warning',
      });
    }
    await this.refresh();
  }

  /** Once, however many requests of a page were refused together. */
  private refresh(): Promise<void> {
    // Asked for late: it needs the client these refusals come from.
    this.reloading ??= this.injector
      .get(SessionLoader)
      .refresh()
      .catch(() => undefined)
      .finally(() => (this.reloading = undefined));
    return this.reloading;
  }
}
