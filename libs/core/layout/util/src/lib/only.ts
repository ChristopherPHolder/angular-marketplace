import { Directive, computed, input } from '@angular/core';

/**
 * Hides something inside a section on the other screen, such as the tab of a
 * widget that is only for desktops: `<button [coreOnly]="item.only">`.
 * The page layout has the CSS, so nothing here depends on the window.
 */
@Directive({ selector: '[coreOnly]', host: { '[class]': 'name()' } })
export class Only {
  readonly coreOnly = input.required<'phone' | 'desktop' | undefined>();

  protected readonly name = computed(() => {
    const only = this.coreOnly();
    return only ? `core-only-${only}` : '';
  });
}
