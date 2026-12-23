import { OnDestroy, Service, computed, inject, signal } from '@angular/core';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingDecision, ModerationStore } from './moderation-store';

export interface HeldDecision extends ListingDecision {
  readonly listing: Listing;
}

/** Long enough to notice a mistake, in milliseconds. */
const HELD_FOR = 6000;

/**
 * Whoever decides a hundred times a day hits the wrong key at some point. A
 * decision waits a moment before it is sent, and the desk goes on meanwhile.
 * Provide it where the desk is: it sends what is left when the desk closes.
 */
@Service({ autoProvided: false })
export class HeldDecisions implements OnDestroy {
  private readonly store = inject(ModerationStore);
  private readonly held = signal<HeldDecision | undefined>(undefined);
  private readonly failed = signal<readonly HeldDecision[]>([]);
  private readonly sent = signal<readonly HeldDecision[]>([]);
  private timer?: ReturnType<typeof setTimeout>;

  /** The last one, as long as it can be taken back. */
  readonly latest = this.held.asReadonly();
  /** They didn't arrive. Their listings still wait. */
  readonly problems = this.failed.asReadonly();
  /** What is behind us, also when it is still on its way. */
  readonly done = computed((): readonly HeldDecision[] => {
    const held = this.held();
    return held ? [...this.sent(), held] : this.sent();
  });

  hold(listing: Listing, decision: ListingDecision): void {
    void this.send();
    this.failed.update((all) => all.filter((one) => !isAbout(one, listing)));
    this.held.set({ ...decision, listing });
    this.timer = setTimeout(() => void this.send(), HELD_FOR);
  }

  /** @returns what it was about, to open it again */
  takeBack(): Listing | undefined {
    const listing = this.held()?.listing;
    clearTimeout(this.timer);
    this.held.set(undefined);
    return listing;
  }

  /** Without waiting any longer. */
  async send(): Promise<void> {
    const decision = this.held();
    if (!decision) return;
    clearTimeout(this.timer);
    this.held.set(undefined);
    this.sent.update((all) => [...all, decision]);
    try {
      await this.store.decide(decision.listing, decision);
    } catch {
      this.sent.update((all) => all.filter((one) => one !== decision));
      this.failed.update((all) => [...all, decision]);
    }
  }

  ngOnDestroy(): void {
    void this.send();
  }
}

const isAbout = (decision: HeldDecision, { id }: Listing) =>
  decision.listing.id === id;
