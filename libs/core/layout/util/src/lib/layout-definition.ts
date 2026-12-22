import { TemplateRef, Type } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';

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

/**
 * Inputs of every frame and page template:
 * `slots = input.required<LayoutSlots>()` and `options = input<Options>({})`.
 * A slot nobody filled is missing.
 *
 * On a screen where nothing in a slot is shown, its wrapper disappears by itself.
 * A title or button beside it does too with these two classes:
 *
 * ```html
 * <aside class="core-around-slot">
 *   <h2>…</h2>
 *   <div class="core-slot"><ng-container [ngTemplateOutlet]="slot" /></div>
 * </aside>
 * ```
 */
export type LayoutSlots = Readonly<
  Record<string, TemplateRef<unknown> | undefined>
>;

/**
 * Inputs of every arrangement:
 * `items = input.required<readonly LayoutItem[]>()` and `options = input<Options>({})`.
 */
export interface LayoutItem {
  readonly id: string;
  readonly label: string;
  readonly content: TemplateRef<unknown>;
  /**
   * Its content hides itself on the other screen, together with what is only
   * around it. Anything else that belongs to it, such as a tab, says so with
   * `[coreOnly]="item.only"`.
   */
  readonly only?: 'phone' | 'desktop';
}

export interface SlotLayout {
  readonly slots: LayoutSlots;
  readonly options: Options;
}
