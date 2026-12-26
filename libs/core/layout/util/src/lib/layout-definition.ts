import { TemplateRef, Type } from '@angular/core';

export type LayoutKind =
  | 'frame'
  | 'landing'
  | 'results'
  | 'details'
  | 'checkout'
  | 'workspace'
  | 'personal'
  | 'arrangement';

/** What the app knows about a layout before loading it. One component for every screen. */
export interface LayoutDefinition {
  readonly kind: LayoutKind;
  readonly name: string;
  readonly load: () => Promise<Type<unknown>>;
}

/** What to draw somewhere, such as everything a market put in one slot. */
export interface LayoutSlot {
  readonly content: TemplateRef<unknown>;
  /**
   * The only kind of screen it is for, if there is one. The content hides itself
   * on the other, together with a wrapper that has nothing else in it. Anything
   * more that belongs to it, such as a title or a tab, says so with `coreOnly`:
   *
   * ```html
   * <aside [coreOnly]="side.only">
   *   <h2>…</h2>
   *   <ng-container [ngTemplateOutlet]="side.content" />
   * </aside>
   * ```
   */
  readonly only?: 'phone' | 'desktop';
  /**
   * There is one thing in it. A template that gives it a title puts the class
   * `core-titled` around it, so the title isn't there twice.
   */
  readonly isSingle?: boolean;
  /**
   * What it comes down to, such as `€40` for an order. A template that folds it
   * away says so on the button that opens it.
   */
  readonly brief?: string;
}

/**
 * Inputs of every frame and page template:
 * `slots = input.required<LayoutSlots>()` and `options`, see `defineOptions`.
 * A slot nobody filled is missing.
 */
export type LayoutSlots = Readonly<Record<string, LayoutSlot | undefined>>;

/** What the slots of each kind are called, in the order people read them. */
export const SLOT_NAMES: Readonly<
  Record<Exclude<LayoutKind, 'arrangement'>, readonly string[]>
> = {
  frame: ['header', 'navigation', 'main', 'aside', 'footer'],
  landing: ['hero', 'main', 'extra', 'footer'],
  results: ['summary', 'filters', 'order', 'main', 'map', 'footer'],
  details: ['media', 'summary', 'main', 'side', 'related', 'actions'],
  checkout: ['progress', 'main', 'summary', 'trust'],
  workspace: ['toolbar', 'navigation', 'main', 'detail'],
  personal: ['header', 'navigation', 'main', 'side'],
};

/**
 * Inputs of every arrangement:
 * `items = input.required<readonly LayoutItem[]>()` and `options`.
 */
export interface LayoutItem extends LayoutSlot {
  readonly id: string;
  readonly label: string;
}
