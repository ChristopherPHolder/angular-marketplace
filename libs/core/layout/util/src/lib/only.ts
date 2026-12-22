import { Directive, computed, input } from '@angular/core';
import { LayoutSlot } from './layout-definition';

type Screen = LayoutSlot['only'];

/**
 * Hides something on the other screen that belongs to a widget or a slot, such
 * as a tab: `<button [coreOnly]="item.only">`. With several it stays as long as
 * one of them is there: `<div [coreOnly]="[slots()['side'], slots()['map']]">`.
 * The page layout has the CSS, so nothing here depends on the window.
 */
@Directive({ selector: '[coreOnly]', host: { '[class]': 'name()' } })
export class Only {
  readonly coreOnly = input.required<
    Screen | readonly (Pick<LayoutSlot, 'only'> | undefined)[]
  >();

  protected readonly name = computed(() => {
    const only = this.coreOnly();
    const screen = typeof only === 'object' ? onlyOf(only) : only;
    return screen ? `core-only-${screen}` : '';
  });
}

/** The one screen all of them are for, if there is one. */
export function onlyOf(
  things: readonly (Pick<LayoutSlot, 'only'> | undefined)[],
): Screen {
  const [first, ...others] = things.filter((thing) => thing !== undefined);
  return others.every(({ only }) => only === first.only)
    ? first?.only
    : undefined;
}
