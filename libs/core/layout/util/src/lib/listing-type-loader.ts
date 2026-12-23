import { Service, TransferState, inject, makeStateKey } from '@angular/core';
import { MarketStore, Slots } from '@marketplace/core/configuration/util';
import { Conditions } from './conditions';
import { SectionPlan, planPage } from './page-plan';
import { SectionLoader } from './section-loader';

const NOTHING: Slots = {};
const DRAWN = makeStateKey<string>('core-listing-type');

/**
 * Loads the code for what a kind of listing brings to its page. Which kind that
 * is comes with the listing, so it can't be loaded together with the page.
 */
@Service()
export class ListingTypeLoader {
  private readonly market = inject(MarketStore);
  private readonly conditions = inject(Conditions);
  private readonly sections = inject(SectionLoader);
  private readonly transfer = inject(TransferState);

  /** What this kind brings. */
  slotsOf(type: string): Slots {
    return this.market.configuration().catalog[type]?.slots ?? NOTHING;
  }

  /** Whether all of it can be drawn at once. */
  isReady(type: string): boolean {
    return this.sections.isReady(this.planned(type));
  }

  /** Never rejects: a page is better with something missing than not at all. */
  async load(type: string): Promise<void> {
    // Only the server's own state is sent along.
    this.transfer.set(DRAWN, type);
    const slots = this.slotsOf(type);
    await this.sections.load(this.planned(type));
    // In a preview somebody can change it while it loads.
    if (this.slotsOf(type) !== slots) await this.load(type);
  }

  /** The kind the server drew, if this page came from there. */
  drawn(): string | undefined {
    return this.transfer.get(DRAWN, undefined);
  }

  /** So the browser can take over the same page. */
  async loadDrawn(): Promise<void> {
    const type = this.drawn();
    if (type !== undefined) await this.load(type);
  }

  private planned(type: string): readonly SectionPlan[] {
    const { slots } = planPage(
      { template: '', slots: this.slotsOf(type) },
      {},
      (when) => this.conditions.hold(when, type),
    );
    return Object.values(slots).flat();
  }
}
