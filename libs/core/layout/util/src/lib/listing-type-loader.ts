import {
  Injector,
  Service,
  TransferState,
  inject,
  makeStateKey,
  signal,
} from '@angular/core';
import {
  MarketStore,
  Section,
  Slots,
} from '@marketplace/core/configuration/util';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { WidgetRegistry } from '@marketplace/core/widgets/util';
import { LayoutRegistry } from './layout-registry';

const NOTHING: Slots = {};
const DRAWN = makeStateKey<string>('core-listing-type');

/**
 * Loads the code for what a kind of listing brings to its page. Which kind that
 * is comes with the listing, so it can't be loaded together with the page.
 */
@Service()
export class ListingTypeLoader {
  private readonly market = inject(MarketStore);
  private readonly layouts = inject(LayoutRegistry);
  private readonly widgets = inject(WidgetRegistry);
  private readonly injector = inject(Injector);
  private readonly transfer = inject(TransferState);

  /** Also what doesn't exist or failed: a page doesn't wait for it any longer. */
  private readonly settled = signal<ReadonlySet<string>>(new Set());

  /** What this kind brings. */
  slotsOf(type: string): Slots {
    return this.market.configuration().catalog[type]?.slots ?? NOTHING;
  }

  /** Whether all of it can be drawn at once. */
  isReady(type: string): boolean {
    const settled = this.settled();
    return codeOf(this.slotsOf(type)).every((name) => settled.has(name));
  }

  /** Never rejects: a page is better with something missing than not at all. */
  async load(type: string): Promise<void> {
    // Only the server's own state is sent along.
    this.transfer.set(DRAWN, type);
    const slots = this.slotsOf(type);
    const sections = Object.values(slots).flat();
    await Promise.all([
      this.widgets.preload(sections.flatMap(widgetsOf)),
      ...sections.map(({ arrange }) => this.loadArrangement(arrange)),
    ]);
    this.settled.update((settled) => new Set([...settled, ...codeOf(slots)]));
    // In a preview somebody can change it while it loads.
    if (this.slotsOf(type) !== slots) await this.load(type);
  }

  /** The kind the server drew, so the browser can take over the same page. */
  async loadDrawn(): Promise<void> {
    const type = this.transfer.get(DRAWN, undefined);
    if (type !== undefined) await this.load(type);
  }

  private async loadArrangement(name: string): Promise<void> {
    try {
      await this.layouts.load('arrangement', name);
    } catch (error) {
      // Only asked for now: most pages have no use for it.
      this.injector
        .get(ErrorReporter)
        .report(error, `layout arrangement/${name}`);
    }
  }
}

const widgetsOf = ({ widgets }: Section) => widgets.map(({ widget }) => widget);

const codeOf = (slots: Slots): readonly string[] =>
  Object.values(slots)
    .flat()
    .flatMap((section) => [section.arrange, ...widgetsOf(section)]);
