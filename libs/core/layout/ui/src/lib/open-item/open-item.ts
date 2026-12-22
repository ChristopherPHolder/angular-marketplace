import {
  DOCUMENT,
  Directive,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { LayoutSlot } from '@marketplace/core/layout/util';

/** Anything that is open one at a time, such as a `LayoutItem`. */
export type Openable = Pick<LayoutSlot, 'only'> & { readonly id: string };

/** On which screen something is shown, for `coreOnly`. */
export type Shown = Pick<LayoutSlot, 'only'>;

/** What one kind of screen has, and which of it is open. */
interface Here<T> {
  readonly screen: (typeof SCREENS)[number];
  readonly items: readonly T[];
  readonly index: number;
}

const SCREENS = ['phone', 'desktop'] as const;

/**
 * Keeps which one of several is open, such as a tab or a step:
 *
 * ```html
 * <div #open="coreOpenItem" [coreOpenItem]="items()">
 *   @for (item of items(); track item.id) {
 *     @let shown = open.shows(item);
 *     <section [hidden]="!shown" [coreOnly]="shown?.only">…</section>
 * ```
 *
 * A widget can be missing on one kind of screen. Then the first one that is
 * there is open instead, from the start and without knowing the screen, so there
 * is something to read before any JavaScript runs.
 */
@Directive({
  selector: '[coreOpenItem]',
  exportAs: 'coreOpenItem',
  host: { '(window:resize)': 'settle()' },
})
export class OpenItem<T extends Openable> {
  readonly items = input.required<readonly T[]>({ alias: 'coreOpenItem' });
  /** The id of the one to start with, if not the first. */
  readonly startWith = input<string>();

  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly chosen = linkedSignal(() => this.startWith());
  private readonly screens = computed((): readonly Here<T>[] =>
    SCREENS.map((screen) => {
      const items = this.items().filter(({ only }) => !only || only === screen);
      const index = items.findIndex(({ id }) => id === this.chosen());
      return { screen, items, index: Math.max(0, index) };
    }),
  );

  /** The open one, or the first until this browser has said what it has. */
  readonly current = computed(
    () =>
      this.items().find(({ id }) => id === this.chosen()) ?? this.items().at(0),
  );

  constructor() {
    afterRenderEffect(() => this.settle());
  }

  /** Whether it is open, and if so on which screen. */
  shows(item: T): Shown | undefined {
    return this.on(({ items, index }) => items[index] === item);
  }

  /** Whether there is one after the open one, or before it with -1. */
  has(step: 1 | -1): Shown | undefined {
    return this.on(({ items, index }) => items[index + step] !== undefined);
  }

  /** Whether there is anything to choose from. */
  several(): Shown | undefined {
    return this.on(({ items }) => items.length > 1);
  }

  open(item: T): void {
    this.chosen.set(item.id);
  }

  /** Opens the next one this screen has, or with -1 the one before. */
  move(step: 1 | -1): void {
    const { items, index } = this.here();
    const next = items.at(index + step);
    if (next && index + step >= 0) this.open(next);
  }

  /** Where a finger swiped to. Everything is the other way around in right-to-left text. */
  swipe(to: 'left' | 'right'): void {
    const isRtl = this.element.matches(':dir(rtl)');
    this.move((to === 'left') === isRtl ? -1 : 1);
  }

  /** Chooses what this screen shows already, in case it doesn't have what was chosen. */
  protected settle(): void {
    const { items, index } = this.here();
    if (items.length) this.open(items[index]);
  }

  private here(): Here<T> {
    const isPhone = this.window?.matchMedia?.('(width < 48rem)').matches;
    return this.screens()[isPhone ? 0 : 1];
  }

  private on(matches: (here: Here<T>) => boolean): Shown | undefined {
    const found = this.screens().filter(matches);
    if (!found.length) return undefined;
    return { only: found.length === 1 ? found[0].screen : undefined };
  }
}
