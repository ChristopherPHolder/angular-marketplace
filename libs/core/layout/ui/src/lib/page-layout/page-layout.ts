import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  contentChildren,
  inject,
  input,
  linkedSignal,
  resource,
  viewChildren,
} from '@angular/core';
import {
  MarketStore,
  PageConfiguration,
  PersonalStore,
  Slots,
} from '@marketplace/core/configuration/util';
import {
  Conditions,
  LayoutRegistry,
  LayoutSlot,
  LayoutSlots,
  ListingTypeLoader,
  Only,
  PageStarts,
  SLOT_NAMES,
  SectionLoader,
  fitSlots,
  hasContent,
  onlyOf,
  planPage,
  readOwnLayout,
  readTemplate,
  rearrange,
  widgetsOf,
} from '@marketplace/core/layout/util';
import { PageState } from '@marketplace/core/page-state/util';
import { PageContext } from '@marketplace/core/widgets/util';
import { ArrangePage } from '../arrange-page/arrange-page';
import { LayoutOutlet } from '../layout-outlet/layout-outlet';
import { LayoutPart } from '../layout-outlet/layout-part';
import { Section } from '../section/section';
import { Slot } from '../slot/slot';

const NOT_ARRANGED: PageConfiguration = { template: '', slots: {} };

type FilledSlot = Pick<LayoutSlot, 'only' | 'isSingle'> & {
  readonly name: string;
};

/**
 * A page the way the market arranged it, around what the code itself brings:
 *
 * ```html
 * <core-page-layout page="listing-details" [context]="{ listingId: id() }">
 *   <ng-template coreSlot="main"><h1>…</h1></ng-template>
 * </core-page-layout>
 * ```
 *
 * The route loads what it needs with `pageLayout()`, which can also say how the
 * page is arranged until the market arranges it. Without either, it shows only
 * what the code brings. It may bring something for several
 * slots: what a template has no slot for joins `main`, and `use="default"` makes
 * room for whatever the market chose instead.
 *
 * With `listingType`, what the catalog says about that kind of listing joins the
 * market's own sections.
 *
 * What its widgets share is theirs alone: every page has a `PageState` of its own.
 */
@Component({
  selector: 'core-page-layout',
  imports: [
    ArrangePage,
    LayoutOutlet,
    LayoutPart,
    NgTemplateOutlet,
    Only,
    Section,
  ],
  templateUrl: './page-layout.html',
  styleUrl: './page-layout.css',
  // Its CSS also hides what a template or an arrangement put around a widget.
  encapsulation: ViewEncapsulation.None,
  providers: [PageState],
})
export class PageLayout {
  private readonly market = inject(MarketStore);
  private readonly starts = inject(PageStarts);
  private readonly layouts = inject(LayoutRegistry);
  private readonly conditions = inject(Conditions);
  private readonly sections = inject(SectionLoader);
  private readonly listingTypes = inject(ListingTypeLoader);
  private readonly personal = inject(PersonalStore);

  /** Such as `listing-details`. */
  readonly page = input.required<string>();
  /** What the page is about. Every widget on it gets this. */
  readonly context = input<PageContext>({});
  /** The kind of listing it is about, once that is known. */
  readonly listingType = input<string>();
  /** Lets people hide and reorder its widgets, such as on a dashboard. */
  readonly canArrange = input(false, { transform: booleanAttribute });

  /** For the page itself. What it brings gets it with `readFromPage()`. */
  readonly state = inject(PageState);

  private readonly fixed = contentChildren(Slot);
  private readonly parts = viewChildren<LayoutPart<FilledSlot>>(LayoutPart);

  private readonly arranged = computed(
    () => this.starts.arrangementOf(this.page()) ?? NOT_ARRANGED,
  );

  protected readonly template = computed(() => {
    const { kinds, name } = readTemplate(this.arranged().template);
    return kinds
      .map((kind) => ({ kind, component: this.layouts.find(kind, name) }))
      .find(({ component }) => component);
  });
  /** Undefined while there is no template, which then takes everything. */
  private readonly known = computed(() => {
    const kind = this.template()?.kind;
    return kind && kind !== 'arrangement' ? SLOT_NAMES[kind] : undefined;
  });

  /** All at once, and what was there stays while something new loads. */
  private readonly ofTheListing = linkedSignal<
    { type: string | undefined; isReady: boolean; slots: Slots },
    Slots
  >({
    source: () => {
      const type = this.listingType();
      return type === undefined
        ? { type, isReady: true, slots: {} }
        : {
            type,
            isReady: this.listingTypes.isReady(type),
            slots: this.listingTypes.slotsOf(type),
          };
    },
    computation: ({ type, isReady, slots }, previous) => {
      if (isReady) return slots;
      return previous && previous.source.type === type ? previous.value : {};
    },
  });

  /** As the market has it, for whoever looks. */
  protected readonly marketPlan = computed(() => {
    const known = this.known();
    const added = this.ofTheListing();
    return planPage(
      this.arranged(),
      known ? fitSlots(added, known) : added,
      (when) => this.conditions.hold(when, this.listingType()),
    );
  });

  /** With what they, or their group, hid or moved. */
  private readonly plan = computed(() =>
    rearrange(
      this.marketPlan(),
      readOwnLayout(this.personal.read(`layout:${this.page()}`).values),
    ),
  );

  /** What the code itself brings, by the slots there are. */
  private readonly brought = computed(() => {
    const known = this.known();
    return this.fixed().map((slot) => {
      const name = slot.coreSlot();
      return {
        name: known?.includes(name) === false ? 'main' : name,
        use: slot.use(),
        template: slot.template,
      };
    });
  });

  /** The slots with something in them. */
  protected readonly filled = computed(() => {
    const alone = this.brought().filter(({ use }) => use === 'alone');
    const brought = alone.length ? alone : this.brought();
    const slots = alone.length ? {} : this.plan().slots;
    const replaced = this.arranged().replaces ?? [];
    const names = [...brought.map(({ name }) => name), ...Object.keys(slots)];
    return [...new Set(names)]
      .map((name) => {
        const sections = (slots[name] ?? [])
          .map((plan) => this.sections.drawable(plan))
          .filter(hasContent)
          .map((plan) => {
            const widgets = widgetsOf(plan);
            return { plan, widgets, only: onlyOf(widgets) };
          });
        const mine = brought.filter(
          (slot) =>
            slot.name === name &&
            (slot.use === 'alone' ||
              (slot.use !== 'default' && !replaced.includes(name)) ||
              sections.every(({ plan }) => plan.isOfTheListing)),
        );
        return {
          name,
          sections,
          fixed: mine.filter(({ use }) => use !== 'last'),
          last: mine.filter(({ use }) => use === 'last'),
        };
      })
      .filter(
        ({ fixed, last, sections }) =>
          fixed.length || last.length || sections.length,
      )
      .map((slot) => {
        const own = slot.fixed.length + slot.last.length;
        const widgets = slot.sections.flatMap((section) => section.widgets);
        return {
          ...slot,
          // What the code itself brings is there on every screen.
          only: own ? undefined : onlyOf(slot.sections),
          isSingle: own + widgets.length === 1,
        };
      });
  });

  /** By slot. On their own: with each new one, the page would start again. */
  private readonly briefs = computed(
    (): Readonly<Record<string, string | undefined>> =>
      Object.fromEntries(
        this.fixed()
          .filter((slot) => slot.brief())
          .map((slot) => [slot.coreSlot(), slot.brief()]),
      ),
  );
  protected readonly inputs = computed(() => ({
    slots: Object.fromEntries(
      this.parts().map(({ coreLayoutPart, template }) => {
        const { name, only, isSingle } = coreLayoutPart();
        return [
          name,
          { content: template, only, isSingle, brief: this.briefs()[name] },
        ];
      }),
    ) satisfies LayoutSlots,
    options: this.plan().options,
  }));
  protected readonly contents = computed(() =>
    this.parts().map(({ template }) => template),
  );

  protected readonly names = computed(() =>
    this.filled().map(({ name }) => name),
  );

  constructor() {
    this.state.isAbout(() => {
      const { market } = this.market.configuration();
      const context = Object.entries(this.context()).sort();
      return `${market}/${this.page()}?${new URLSearchParams(context)}`;
    });
    // The server waits for it. The browser starts with what the server drew.
    resource({
      params: () => {
        const type = this.listingType();
        const isMissing =
          type !== undefined && !this.listingTypes.isReady(type);
        return isMissing ? type : undefined;
      },
      loader: ({ params }) => this.listingTypes.load(params),
    });
    // What wasn't for this person when the page opened, and is now.
    resource({
      params: () => {
        const sections = Object.values(this.plan().slots).flat();
        return this.sections.isReady(sections) ? undefined : sections;
      },
      loader: ({ params }) => this.sections.load(params),
    });
  }
}
