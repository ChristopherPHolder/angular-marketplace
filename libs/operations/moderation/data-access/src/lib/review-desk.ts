import {
  DestroyRef,
  Injector,
  PLATFORM_ID,
  Service,
  Signal,
  effect,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Permissions } from '@marketplace/core/permissions/util';
import {
  Desk,
  EMPTY_DESK,
  LOOK_LASTS,
} from '@marketplace/operations/moderation/util';

/**
 * Who else is at the desk. Without an answer everybody works as if they were
 * alone: it only saves people from doing the same twice.
 */
@Service({ autoProvided: false })
export class ReviewDesk {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly permissions = inject(Permissions);
  private readonly injector = inject(Injector);
  private readonly destroyed = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly state = signal<Desk>(EMPTY_DESK);

  readonly desk = this.state.asReadonly();

  /** Says which listing is open, and asks about the others, for as long as this lives. */
  follow(listingId: Signal<string | undefined>): void {
    if (!this.isBrowser) return;
    effect(() => void this.say(listingId()), { injector: this.injector });
    const timer = setInterval(() => void this.say(listingId()), LOOK_LASTS / 3);
    this.destroyed.onDestroy(() => {
      clearInterval(timer);
      if (this.mayDecide()) {
        this.api.delete(this.path('looks')).catch(() => undefined);
      }
    });
  }

  /** Somebody else should have a look as well. */
  async ask(listingId: string, question: string): Promise<void> {
    this.state.set(
      await this.api.put<Desk>(
        this.path(`second-looks/${encodeURIComponent(listingId)}`),
        { question },
      ),
    );
  }

  async takeBack(listingId: string): Promise<void> {
    await this.api.delete(
      this.path(`second-looks/${encodeURIComponent(listingId)}`),
    );
    this.state.update(({ looks, secondLooks }) => ({
      looks,
      secondLooks: secondLooks.filter((one) => one.listingId !== listingId),
    }));
  }

  private async say(listingId: string | undefined): Promise<void> {
    try {
      this.state.set(
        listingId && this.mayDecide()
          ? await this.api.put<Desk>(
              this.path(`looks/${encodeURIComponent(listingId)}`),
              {},
            )
          : await this.api.get<Desk>(this.path('desk')),
      );
    } catch {
      // The listing may be decided already. The queue tells about that.
    }
  }

  private mayDecide(): boolean {
    return this.permissions.can('operations.moderation.manage');
  }

  private path(of: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/areas/operations/moderation/${of}`;
  }
}
