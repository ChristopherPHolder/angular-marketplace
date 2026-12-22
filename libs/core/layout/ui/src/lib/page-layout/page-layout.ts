import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ViewEncapsulation,
  computed,
  contentChildren,
  inject,
  input,
  viewChildren,
} from '@angular/core';
import {
  MarketStore,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';
import {
  LayoutRegistry,
  LayoutSlot,
  LayoutSlots,
  Only,
  SLOT_NAMES,
  onlyOf,
  planPage,
} from '@marketplace/core/layout/util';
import { PageContext, WidgetRegistry } from '@marketplace/core/widgets/util';
import { LayoutOutlet } from '../layout-outlet/layout-outlet';
import { LayoutPart } from '../layout-outlet/layout-part';
import { Section } from '../section/section';
import { Slot } from '../slot/slot';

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
 * The route loads what it needs with `pageLayout()`. A page the market didn't
 * arrange shows only what the code brings. It may bring something for several
 * slots: what a template has no slot for joins `main`, and `use="default"` makes
 * room for whatever the market chose instead.
 */
@Component({
  selector: 'core-page-layout',
  imports: [LayoutOutlet, LayoutPart, NgTemplateOutlet, Only, Section],
  templateUrl: './page-layout.html',
  styleUrl: './page-layout.css',
  // Its CSS also hides what a template or an arrangement put around a widget.
  encapsulation: ViewEncapsulation.None,
})
export class PageLayout {
  private readonly market = inject(MarketStore);
  private readonly layouts = inject(LayoutRegistry);
  private readonly widgets = inject(WidgetRegistry);

  /** Such as `listing-details`. */
  readonly page = input.required<string>();
  /** What the page is about. Every widget on it gets this. */
  readonly context = input<PageContext>({});

  private readonly fixed = contentChildren(Slot);
  private readonly parts = viewChildren<LayoutPart<FilledSlot>>(LayoutPart);

  private readonly plan = computed(() => {
    const page = this.market.configuration().pages[this.page()];
    return planPage(page ?? { template: '', slots: {} });
  });

  protected readonly template = computed(() => {
    const { kinds, name } = this.plan().template;
    return kinds
      .map((kind) => ({ kind, component: this.layouts.find(kind, name) }))
      .find(({ component }) => component);
  });

  /** What the code itself brings, by the slots there are. */
  private readonly brought = computed(() => {
    const kind = this.template()?.kind;
    const known = kind && kind !== 'arrangement' ? SLOT_NAMES[kind] : undefined;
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
    const names = [...brought.map(({ name }) => name), ...Object.keys(slots)];
    return [...new Set(names)]
      .map((name) => {
        const sections = (slots[name] ?? [])
          .map((plan, index) => ({
            name: `${name}-${index}`,
            plan,
            widgets: plan.widgets.filter((placement) => this.exists(placement)),
          }))
          .filter(({ widgets }) => widgets.length)
          .map((section) => ({ ...section, only: onlyOf(section.widgets) }));
        return {
          name,
          sections,
          fixed: brought.filter(
            (slot) =>
              slot.name === name &&
              (slot.use !== 'default' || !sections.length),
          ),
        };
      })
      .filter(({ fixed, sections }) => fixed.length || sections.length)
      .map((slot) => ({
        ...slot,
        // What the code itself brings is there on every screen.
        only: slot.fixed.length ? undefined : onlyOf(slot.sections),
        isSingle:
          slot.fixed.length +
            slot.sections.flatMap(({ widgets }) => widgets).length ===
          1,
      }));
  });

  protected readonly inputs = computed(() => ({
    slots: Object.fromEntries(
      this.parts().map(({ coreLayoutPart, template }) => {
        const { name, only, isSingle } = coreLayoutPart();
        return [name, { content: template, only, isSingle }];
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

  private exists({ widget }: WidgetPlacement): boolean {
    return this.widgets.find(widget) !== undefined;
  }
}
